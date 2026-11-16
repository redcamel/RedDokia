import { describe, expect, it, vi } from 'vitest';
import { buildTabContextMenuItems } from '../dom/TabContextMenuDom';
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

  it('supports flat Zone Map shorthand in layout and presets ({ left, center, right, bottomLeftEdgeBar })', () => {
    const schema = expandZoneLayoutShorthand({
      leftTopEdgeBar: ['explorer'],
      leftBottomEdgeBar: ['outline'],
      center: ['editor'],
      right: ['inspector'],
      bottomLeftEdgeBar: ['terminal'],
    });
    expect(schema.type).toBe('col');
    expect(schema.children.length).toBe(2);

    const store = new RedDokiaStore({
      layout: {
        left: ['explorer'],
        center: ['editor'],
        right: ['inspector'],
        bottomLeftEdgeBar: ['terminal'],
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
    expect(rootChildren.length).toBe(2);
    expect(rootChildren[0].id).toBe('split-main-row');
    expect(rootChildren[1].id).toBe('group-bottom-left');

    const edgeScan = store.getEdgeGroups();
    expect(edgeScan.leftTop?.views).toEqual(['explorer']);
    expect(edgeScan.rightTop?.views).toEqual(['inspector']);
    expect(edgeScan.bottomLeftEdgeBar?.views).toEqual(['terminal']);
  });

  it('automatically arranges views by defaultSlot / defaultRole when layout is omitted', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'file-tree', defaultSlot: 'left' },
        { id: 'code-editor', defaultSlot: 'center' },
        { id: 'properties', defaultSlot: 'right' },
        { id: 'output-log', defaultSlot: 'bottom-left' },
      ],
    });

    const state = store.controller.getLayoutState();
    expect(state.rootGrid.children.length).toBe(2);
    expect(state.rootGrid.children[0].id).toBe('split-main-row');
    expect(state.rootGrid.children[1].id).toBe('group-bottom-left');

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
      layout: { center: ['tab-1'] },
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

  it('invokes event callbacks (onLayoutChange, onRenameView, onBeforeCloseView)', () => {
    const onLayoutChange = vi.fn();
    const onRenameView = vi.fn();
    const onBeforeCloseView = vi.fn(() => false);

    const store = new RedDokiaStore({
      views: [
        { id: 'doc-1', renamable: true },
        { id: 'doc-2', closable: true },
      ],
      onLayoutChange,
      onRenameView,
      onBeforeCloseView,
    });

    store.controller.renameView('doc-1', 'Renamed Doc');
    expect(onRenameView).toHaveBeenCalledWith('doc-1', 'Renamed Doc');
    expect(onLayoutChange).toHaveBeenCalled();

    store.controller.closeView('doc-2');
    expect(onBeforeCloseView).toHaveBeenCalledWith(
      'doc-2',
      expect.objectContaining({ id: 'doc-2', title: 'Doc 2' })
    );
    // Because onBeforeCloseView returned false, doc-2 remains open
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

  it('supports Unified Zone Schema with 2x2 grid (center omitted), group options, and nested splits (SPEC 137)', () => {
    const grid2x2 = compileLayoutSchema({
      left: {
        type: 'col',
        children: [['nw'], ['sw']],
      },
      right: {
        type: 'col',
        children: [['ne'], ['se']],
      },
    });
    expect(grid2x2.children.length).toBe(2);
    expect(grid2x2.children[0].type).toBe('split');
    expect(grid2x2.children[1].type).toBe('split');

    const richZone = compileLayoutSchema({
      left: { views: ['nav'], size: 220, fixed: true, minSize: 160 },
      center: {
        type: 'row',
        children: [['doc-a'], ['doc-b']],
      },
      right: { views: ['inspector'], size: 260, fixed: true },
      bottomLeftEdgeBar: { views: ['console'], size: 200, minSize: 120 },
    });
    expect(richZone.children.length).toBe(2);
    const mainRow = richZone.children[0];
    expect(mainRow.type).toBe('split');
    if (mainRow.type === 'split') {
      expect(mainRow.children.length).toBe(3);
      expect(mainRow.children[0].constraints?.minSize).toBe(160);
      expect(mainRow.children[0].constraints?.fixed).toBe(true);
    }
  });

  it('resolves semantic zone aliases (left, center, right, bottomLeftEdgeBar, root) in controller operations (SPEC 137)', () => {
    const store = new RedDokiaStore({
      layout: {
        left: ['nav'],
        center: ['doc-1', 'doc-2'],
        right: ['inspector'],
        bottomLeftEdgeBar: ['console'],
      },
      views: [
        { id: 'nav' },
        { id: 'doc-1' },
        { id: 'doc-2' },
        { id: 'doc-3' },
        { id: 'inspector' },
        { id: 'console' },
      ],
    });

    store.controller.openView('doc-3', 'center');
    const centerGrp = store
      .getAllGroups()
      .find((g) => g.isCenterRootGroup || g.role === 'document');
    expect(centerGrp?.views).toContain('doc-3');

    store.controller.setGroupOptions('left', { locked: true });
    expect(store.getEdgeGroups().leftTop?.locked).toBe(true);
    store.controller.setGroupOptions('left', { locked: false });

    store.controller.swapGroups('left', 'right');
    expect(store.getEdgeGroups().leftTop?.views).toEqual(['inspector']);
    expect(store.getEdgeGroups().rightTop?.views).toEqual(['nav']);

    store.controller.equalizeSplit('root');
    const rootSizes = store.controller
      .getLayoutState()
      .rootGrid.children.map((c) => c.size);
    expect(rootSizes.every((s) => s === rootSizes[0])).toBe(true);
  });

  it('defaults snap to false across all zones unless explicitly set to true', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'v-left', title: 'Left' },
        { id: 'v-center', title: 'Center' },
        { id: 'v-right', title: 'Right' },
      ],
      layout: {
        left: ['v-left'],
        center: ['v-center'],
        right: { views: ['v-right'], snap: true },
      },
    });

    const children = store.controller.getLayoutState().rootGrid.children;
    const leftGroup = children[0];
    const centerGroup = children[1];
    const rightGroup = children[2];

    expect(leftGroup?.constraints?.snap).toBe(false);
    expect(centerGroup?.constraints?.snap).toBe(false);
    expect(rightGroup?.constraints?.snap).toBe(true);
  });

  it('enforces standardized intuitive defaults across locale, renamable, zone sizes, minSize, and priority (SPEC 138)', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'v-left', title: 'Left' },
        { id: 'v-center', title: 'Center' },
        { id: 'v-right', title: 'Right', renamable: true },
      ],
      layout: {
        left: ['v-left'],
        center: ['v-center'],
        right: ['v-right'],
      },
    });

    // 1. Default locale is 'en'
    expect(store.getActiveLocale()).toBe('en');

    // 2. Symmetric left/right sizes (240 / 240), unified minSize (120 for sidebars, 180 for center), and fixed: false unless fixed: true
    const [leftNode, centerNode, rightNode] =
      store.controller.getLayoutState().rootGrid.children;
    expect(leftNode.size).toBe(240);
    expect(rightNode.size).toBe(240);
    expect(leftNode.constraints?.minSize).toBe(120);
    expect(rightNode.constraints?.minSize).toBe(120);
    expect(centerNode.constraints?.minSize).toBe(180);
    expect(leftNode.constraints?.fixed).toBe(false);
    expect(rightNode.constraints?.fixed).toBe(false);
    expect(centerNode.constraints?.fixed).toBe(false);

    // 3. renamable is false by default in context menu unless renamable: true
    const leftMenu = buildTabContextMenuItems(store, 'v-left', leftNode.id);
    const rightMenu = buildTabContextMenuItems(store, 'v-right', rightNode.id);
    expect(leftMenu.some((i) => i.id === 'rename-tab')).toBe(false);
    expect(rightMenu.some((i) => i.id === 'rename-tab')).toBe(true);
  });

  it('does not inject an implicit center zone or promote edge groups to CenterRootGroup when center is omitted', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'explorer', title: 'Explorer' },
        { id: 'preview', title: 'Preview' },
      ],
      layout: {
        left: ['explorer'],
        right: ['preview'],
      },
    });

    const initialGroups = store.getAllGroups();
    expect(initialGroups.length).toBe(2);
    expect(initialGroups.some((g) => g.isCenterRootGroup)).toBe(false);

    // Closing the left tab prunes the left group instead of leaving an Empty Center in the left slot
    store.controller.closeView('explorer');
    const afterFirstClose = store.getAllGroups();
    expect(afterFirstClose.length).toBe(1);
    expect(afterFirstClose[0].views).toEqual(['preview']);

    // Closing the final remaining tab falls back to the root empty center stage
    store.controller.closeView('preview');
    const afterAllClosed = store.getAllGroups();
    expect(afterAllClosed.length).toBe(1);
    expect(afterAllClosed[0].views).toEqual([]);
    expect(afterAllClosed[0].isCenterRootGroup).toBe(true);
  });

  it('collapses a single-tab drawer slot instead of evicting its EdgeBar icon and creates separate columns when leftTopEdgeBar and left are both configured', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'explorer', title: 'Explorer' },
        { id: 'outline', title: 'Outline' },
        { id: 'editor', title: 'Editor' },
        { id: 'copilot', title: 'Copilot' },
      ],
      layout: {
        leftTopEdgeBar: ['explorer'],
        left: ['outline'],
        rightTopEdgeBar: { views: ['copilot'], drawer: true },
        center: ['editor'],
      },
    });

    expect(store.layoutState.edgeBars.left).toBe(true);
    expect(store.layoutState.edgeBars.right).toBe(true);
    expect(store.getEdgeGroups().leftTop?.views).toEqual(['explorer']);
    expect(store.getEdgeGroups().leftTop?.edgeBar).toBe(true);
    expect(store.getEdgeGroups().rightTop?.views).toEqual(['copilot']);

    const allGroups = store.getAllGroups();
    const leftGridGroup = allGroups.find((g) => g.id === 'group-left');
    expect(leftGridGroup).toBeTruthy();
    expect(leftGridGroup?.views).toEqual(['outline']);
    expect(leftGridGroup?.edgeBar).toBeUndefined();

    store.controller.closeView('copilot');
    const rightGroup = store.getEdgeGroups().rightTop;
    expect(rightGroup).toBeTruthy();
    expect(rightGroup?.views).toEqual(['copilot']);
    expect(rightGroup?.collapsed).toBe(true);
  });
});
