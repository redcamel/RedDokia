import { describe, expect, it } from 'vitest';
import { RedDokiaStore } from '../../../src/core/RedDokiaStore';
import { parseAndReconcileSnapshot } from '../../../src/core/snapshotSerializer';
import { REDDOKIA_THEMES } from '../../../src/core/themes';
import { compileLayoutSchema } from '../../../src/core/treeOps';
import type { RedDokiaViewSchema } from '../../../src/core/types';

const baseViews: Record<string, RedDokiaViewSchema> = {
  knownView: { id: 'knownView', title: 'Known View' },
  docTemplate: { id: 'docTemplate', title: 'Document Template' },
};

const fallbackTreeFactory = () =>
  compileLayoutSchema({
    contents: { id: 'group-contents-1', children: ['knownView'] },
  });

describe('snapshotSerializer edge cases', () => {
  it('returns false and preserves current layout when importLayoutJson receives malformed JSON', () => {
    const store = new RedDokiaStore({
      views: [{ id: 'editor', title: 'Editor' }],
      layout: {
        contents: { id: 'grp-main', children: ['editor'] },
      },
    });
    const prevState = store.controller.getLayoutState();

    const ok = store.controller.importLayoutJson('{ malformed :: json');

    expect(ok).toBe(false);
    expect(store.controller.getLayoutState()).toBe(prevState);
  });

  it('falls back to dark theme when snapshot contains an unknown themeId not in custom themes', () => {
    const store = new RedDokiaStore({
      views: [{ id: 'knownView', title: 'Known View' }],
      layout: {
        contents: { id: 'group-contents-1', children: ['knownView'] },
      },
    });
    const snapshotJson = JSON.stringify({
      __reddokiaSnapshot: true,
      version: '1',
      themeId: 'nonexistent-custom-theme',
      edgeBars: { left: false, right: false },
      activeGroupId: 'group-contents-1',
      rootGrid: fallbackTreeFactory(),
    });

    const ok = store.controller.importLayoutJson(snapshotJson);
    const activeTheme = store.getActiveTheme();

    expect(ok).toBe(true);
    expect(activeTheme.base).toBe('dark');
    expect(activeTheme.shellBg).toBe(REDDOKIA_THEMES.dark.shellBg);
    expect(activeTheme.panelBg).toBe(REDDOKIA_THEMES.dark.panelBg);
  });

  it('restores dynamic templateId views with their serialized params object intact', () => {
    const sourceStore = new RedDokiaStore({
      views: [
        { id: 'knownView', title: 'Known View' },
        { id: 'docTemplate', title: 'Document Template' },
      ],
      layout: {
        contents: { id: 'group-contents-1', children: ['knownView'] },
      },
    });
    const expectedParams = {
      filePath: '/shaders/pbr.wgsl',
      line: 42,
      nested: { mode: 'wgsl', readonly: true },
    };
    sourceStore.controller.openView('doc-42', {
      templateId: 'docTemplate',
      title: 'PBR Shader',
      params: expectedParams,
    });
    const exported = sourceStore.controller.exportLayoutJson();

    const targetStore = new RedDokiaStore({
      views: [
        { id: 'knownView', title: 'Known View' },
        { id: 'docTemplate', title: 'Document Template' },
      ],
      layout: {
        contents: { id: 'group-contents-1', children: ['knownView'] },
      },
    });

    const ok = targetStore.controller.importLayoutJson(exported);
    const restoredSpec = targetStore.getViewsMap().get('doc-42');

    expect(ok).toBe(true);
    expect(restoredSpec?.templateId).toBe('docTemplate');
    expect(restoredSpec?.title).toBe('PBR Shader');
    expect(restoredSpec?.params).toEqual(expectedParams);
  });

  it('ignores unknown view IDs in a snapshot that are neither in viewsSchema nor valid templateId clones', () => {
    const rootWithUnknowns = compileLayoutSchema({
      contents: {
        id: 'group-contents-1',
        children: ['knownView', 'ghost-view'],
        activeViewId: 'ghost-view',
      },
    });
    const rawSnapshot = JSON.stringify({
      __reddokiaSnapshot: true,
      version: '1',
      themeId: 'dark',
      edgeBars: { left: false, right: false },
      activeGroupId: 'group-contents-1',
      rootGrid: rootWithUnknowns,
      floatingGroups: [
        {
          id: 'float-ghost',
          top: 20,
          left: 20,
          width: 300,
          height: 200,
          views: ['ghost-float-view'],
          activeViewId: 'ghost-float-view',
          zOrder: 1,
        },
      ],
      runtimeViews: {
        'ghost-view': {
          templateId: 'missing-template',
          title: 'Ghost',
        },
      },
    });

    const restored = parseAndReconcileSnapshot(rawSnapshot, {
      baseViews,
      fallbackTreeFactory,
      defaultThemeId: 'dark',
      defaultActiveGroupId: 'group-contents-1',
    });

    expect(restored).not.toBeNull();
    const center = restored?.rootGrid.children[0];
    expect(center?.type).toBe('group');
    if (center && center.type === 'group') {
      expect(center.views).toEqual(['knownView']);
      expect(center.activeViewId).toBe('knownView');
    }
    expect(restored?.floatingGroups).toBeUndefined();
    expect(restored?.runtimeViews).toBeUndefined();
  });
});
