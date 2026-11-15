import { describe, expect, it, vi } from 'vitest';
import { checkZeroHeightContainerWarning } from '../RedDokiaEngine';
import {
  createDefaultWorkbenchTree,
  humanizeViewId,
  normalizeViewsInput,
  RedDokiaStore,
} from '../RedDokiaStore';
import { compileLayoutSchema, expandZoneLayoutShorthand } from '../treeOps';
import type { RedDokiaInstance } from '../../index';
import type { RedDokiaSvelteComponentInstance } from '../../svelte';
import type { RedDokiaVueExpose } from '../../vue';

describe('Zero-Hurdle Framework DX Enhancements (SPEC 135)', () => {
  it('humanizes view IDs automatically when title is omitted', () => {
    expect(humanizeViewId('scene-explorer')).toBe('Scene Explorer');
    expect(humanizeViewId('inspectorPanel')).toBe('Inspector Panel');
    expect(humanizeViewId('build_console')).toBe('Build Console');

    const normalized = normalizeViewsInput([
      { id: 'scene-explorer' },
      { id: 'inspectorPanel', defaultSlot: 'right' },
    ]);

    expect(normalized[0].title).toBe('Scene Explorer');
    expect(normalized[1].title).toBe('Inspector Panel');
    expect(normalized[1].defaultRole).toBe('tool');

    const store = new RedDokiaStore({
      views: [{ id: 'scene-explorer' }],
    });
    expect(store.getViewsMap().get('scene-explorer')?.title).toBe(
      'Scene Explorer'
    );
  });

  it('supports flat Zone Map shorthand in defaultLayout and presets ({ left, center, right, bottom })', () => {
    const schema = expandZoneLayoutShorthand({
      left: ['explorer'],
      leftBottom: ['outline'],
      center: ['editor'],
      right: ['inspector'],
      bottom: ['terminal'],
    });
    expect(schema.type).toBe('row');
    expect(schema.children.length).toBe(3);

    const store = new RedDokiaStore({
      defaultLayout: {
        left: ['explorer'],
        center: ['editor'],
        right: ['inspector'],
        bottom: ['terminal'],
      },
      views: [
        { id: 'explorer' },
        { id: 'editor' },
        { id: 'inspector' },
        { id: 'terminal' },
      ],
    });

    const state = store.controller.getLayoutState();
    const rootChildren = state.rootGrid.children;
    expect(rootChildren.length).toBe(3);
    expect(rootChildren[0].id).toBe('group-left-top');
    expect(rootChildren[1].id).toBe('split-center');
    expect(rootChildren[2].id).toBe('group-right-top');

    const edgeScan = store.getEdgeGroups();
    expect(edgeScan.leftTop?.views).toEqual(['explorer']);
    expect(edgeScan.rightTop?.views).toEqual(['inspector']);
    expect(edgeScan.bottom?.views).toEqual(['terminal']);
  });

  it('automatically arranges views by defaultSlot / defaultRole when defaultLayout is omitted', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'file-tree', defaultSlot: 'left' },
        { id: 'code-editor', defaultSlot: 'center' },
        { id: 'properties', defaultSlot: 'right' },
        { id: 'output-log', defaultSlot: 'bottom' },
      ],
    });

    const state = store.controller.getLayoutState();
    expect(state.rootGrid.children.length).toBe(3);
    expect(state.rootGrid.children[0].id).toBe('group-left-top');
    expect(state.rootGrid.children[1].id).toBe('split-center');
    expect(state.rootGrid.children[2].id).toBe('group-right-top');

    // Also test mixed defaultRole ('tool' + 'document') without defaultSlot
    const roleTree = createDefaultWorkbenchTree([
      { id: 'tool-sidebar', defaultRole: 'tool' },
      { id: 'main-doc', defaultRole: 'document' },
    ]);
    expect(roleTree.children.length).toBe(2);
    expect(roleTree.children[0].id).toBe('group-left-top');
    expect(roleTree.children[1].id).toBe('group-editor-1');

    // Compile direct zone layout via compileLayoutSchema
    const compiled = compileLayoutSchema({
      left: ['a'],
      center: ['b'],
    });
    expect(compiled.children.length).toBe(2);
  });

  it('guarantees RedDokiaController method parity on RedDokiaInstance, RedDokiaVueExpose, and RedDokiaSvelteComponentInstance types', () => {
    const store = new RedDokiaStore({
      views: [{ id: 'tab-1' }, { id: 'tab-2' }],
      defaultLayout: { center: ['tab-1'] },
    });

    // Type-level & runtime controller delegation check
    const checkControllerMethods = (
      ctrlLike: Pick<
        RedDokiaInstance & RedDokiaVueExpose & RedDokiaSvelteComponentInstance,
        'openView' | 'closeView' | 'renameView' | 'getLayoutState'
      >
    ) => {
      expect(typeof ctrlLike.openView).toBe('function');
      expect(typeof ctrlLike.closeView).toBe('function');
      expect(typeof ctrlLike.renameView).toBe('function');
      expect(typeof ctrlLike.getLayoutState).toBe('function');
    };

    checkControllerMethods(store.controller);
  });

  it('invokes lowercase event callback aliases (onlayoutchange, onrenameview, onbeforecloseview)', () => {
    const onlayoutchange = vi.fn();
    const onrenameview = vi.fn();
    const onbeforecloseview = vi.fn(() => false);

    const store = new RedDokiaStore({
      views: [
        { id: 'doc-1', renamable: true },
        { id: 'doc-2', closable: true },
      ],
      onlayoutchange,
      onrenameview,
      onbeforecloseview,
    });

    store.controller.renameView('doc-1', 'Renamed Doc');
    expect(onrenameview).toHaveBeenCalledWith('doc-1', 'Renamed Doc');
    expect(onlayoutchange).toHaveBeenCalled();

    store.controller.closeView('doc-2');
    expect(onbeforecloseview).toHaveBeenCalledWith(
      'doc-2',
      expect.objectContaining({ id: 'doc-2', title: 'Doc 2' })
    );
    // Because onbeforecloseview returned false, doc-2 remains open
    expect(store.getAllGroups()[0].views).toContain('doc-2');
  });

  it('emits a helpful console.warn when host container has 0px height with positive width', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

    expect(checkZeroHeightContainerWarning(0, 0)).toBe(false);
    expect(checkZeroHeightContainerWarning(1280, 720)).toBe(false);
    expect(checkZeroHeightContainerWarning(1280, 0)).toBe(true);
    expect(warnSpy).toHaveBeenCalledWith(
      expect.stringContaining('Host container has 0px height')
    );

    warnSpy.mockRestore();
  });
});
