import { describe, expect, it } from 'vitest';
import {
  compileLayoutSchema,
  openViewInDocumentGroupInTree
} from '../treeOps';
import { solveLayoutGeometry } from '../geometrySolver';
import {
  createSerializedSnapshotJson,
  parseAndReconcileSnapshot
} from '../snapshotSerializer';
import type { RedDokiaLayoutSchema, RedDokiaLayoutState } from '../types';

const TEST_SCHEMA: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      id: 'group-left',
      edgeSlot: 'left-top',
      size: 250,
      views: ['explorer'],
      activeViewId: 'explorer'
    },
    {
      id: 'group-editor-1',
      contentsStage: true,
      size: 600,
      views: ['main.ts', 'preview-1.ts'],
      activeViewId: 'preview-1.ts'
    },
    {
      id: 'group-right',
      edgeSlot: 'right-top',
      size: 250,
      views: ['inspector'],
      activeViewId: 'inspector'
    }
  ]
};

describe('& Phase-2 Features', () => {
  it('replaces an existing preview tab in-place when opening another preview view', () => {
    const root = compileLayoutSchema(TEST_SCHEMA);
    const previewSet = new Set<string>(['preview-1.ts']);

    const res = openViewInDocumentGroupInTree(
      root,
      'preview-2.ts',
      undefined,
      'group-editor-1',
      previewSet
    );

    expect(res.replacedViewId).toBe('preview-1.ts');
    const editorGroup = res.rootGrid.children[1];
    expect(editorGroup.type).toBe('group');
    if (editorGroup.type === 'group') {
      expect(editorGroup.views).toEqual(['main.ts', 'preview-2.ts']);
      expect(editorGroup.activeViewId).toBe('preview-2.ts');
    }
  });

  it('projects Slide-Over Edge Drawer as an overlay while keeping ContentsStage width at 100% (0px grid push, )', () => {
    const root = compileLayoutSchema(TEST_SCHEMA);
    const viewport = { top: 0, left: 0, width: 1200, height: 800 };

    const dockedGeo = solveLayoutGeometry(root, viewport, undefined, null, 0);
    expect(dockedGeo.groupRects['group-left'].collapsed).toBe(false);
    expect(dockedGeo.groupRects['group-left'].drawer).toBe(false);
    expect(dockedGeo.groupRects['group-editor-1'].width).toBeLessThan(1200);

    const drawerGeo = solveLayoutGeometry(
      root,
      viewport,
      undefined,
      null,
      0,
      undefined,
      { 'left-top': true, 'right-top': true }
    );

    expect(drawerGeo.groupRects['group-editor-1'].width).toBe(1200);
    expect(drawerGeo.groupRects['group-editor-1'].left).toBe(0);

    expect(drawerGeo.groupRects['group-left'].collapsed).toBe(false);
    expect(drawerGeo.groupRects['group-left'].drawer).toBe(true);
    expect(drawerGeo.groupRects['group-left'].left).toBe(0);
    expect(drawerGeo.groupRects['group-left'].width).toBe(250);
    expect(drawerGeo.viewRects['explorer'].visible).toBe(true);
    expect(drawerGeo.viewRects['explorer'].drawer).toBe(true);

    expect(drawerGeo.groupRects['group-right'].collapsed).toBe(false);
    expect(drawerGeo.groupRects['group-right'].drawer).toBe(true);
    expect(drawerGeo.groupRects['group-right'].left).toBe(1200 - 250);
    expect(drawerGeo.viewRects['inspector'].visible).toBe(true);
    expect(drawerGeo.viewRects['inspector'].drawer).toBe(true);
  });

  it('preserves edgeDrawerSlots and preview/renamable metadata across snapshot serialization', () => {
    const root = compileLayoutSchema(TEST_SCHEMA);
    const state: RedDokiaLayoutState = {
      version: '1',
      themeId: 'dark',
      edgeBars: { left: true, right: true, bottom: true },
      edgeDrawerSlots: { 'left-top': true },
      statusBarVisible: true,
      activeGroupId: 'group-editor-1',
      maximizedGroupId: null,
      rootGrid: root,
      runtimeViews: {
        'main.ts': { title: 'Renamed.ts', renamable: true, preview: false }
      }
    };

    const json = createSerializedSnapshotJson(state, '1');
    const restored = parseAndReconcileSnapshot(json, {
      storageVersion: '1',
      requireVersionMatch: true,
      baseViews: {
        explorer: { id: 'explorer', title: 'Explorer' },
        'main.ts': { id: 'main.ts', title: 'main.ts' },
        'preview-1.ts': { id: 'preview-1.ts', title: 'preview-1.ts' },
        inspector: { id: 'inspector', title: 'Inspector' }
      },
      fallbackTreeFactory: () => root,
      defaultThemeId: 'dark',
      showStatusBar: true,
      defaultActiveGroupId: 'group-editor-1'
    });

    expect(restored).not.toBeNull();
    expect(restored?.edgeDrawerSlots).toEqual({ 'left-top': true });
    expect(restored?.runtimeViews?.['main.ts']?.title).toBe('Renamed.ts');
  });
});
