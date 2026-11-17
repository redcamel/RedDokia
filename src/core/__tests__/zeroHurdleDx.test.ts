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
      { id: 'inspectorPanel', defaultSlot: 'right-top' },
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

  it('supports flat Zone Map shorthand in layout and presets ({ leftTopEdgeBar, contents, rightTopEdgeBar, bottomLeftEdgeBar })', () => {
    const schema = expandZoneLayoutShorthand({
      leftTopEdgeBar: ['explorer'],
      leftBottomEdgeBar: ['outline'],
      contents: ['editor'],
      rightTopEdgeBar: ['inspector'],
      bottomLeftEdgeBar: ['terminal'],
    });
    expect(schema.type).toBe('col');
    expect(schema.children.length).toBe(2);

    const store = new RedDokiaStore({
      layout: {
        leftTopEdgeBar: ['explorer'],
        contents: ['editor'],
        rightTopEdgeBar: ['inspector'],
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
    expect(edgeScan.leftTopEdgeBar?.views).toEqual(['explorer']);
    expect(edgeScan.rightTopEdgeBar?.views).toEqual(['inspector']);
    expect(edgeScan.bottomLeftEdgeBar?.views).toEqual(['terminal']);
  });

  it('automatically arranges views by defaultSlot / defaultRole when layout is omitted', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'file-tree', defaultSlot: 'left-top' },
        { id: 'code-editor', defaultSlot: 'contents' },
        { id: 'properties', defaultSlot: 'right-top' },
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
      leftTopEdgeBar: ['a'],
      contents: ['b'],
    });
    expect(compiled.children.length).toBe(2);
  });

  it('guarantees RedDokiaController method parity on RedDokiaInstance, RedDokiaVueExpose, and RedDokiaSvelteComponentInstance types', () => {
    const store = new RedDokiaStore({
      views: [{ id: 'tab-1' }, { id: 'tab-2' }],
      layout: { contents: ['tab-1'] },
    });

    // Type-level & runtime controller delegation check
    const checkControllerMethods = (
      ctrlLike: Pick<
        RedDokiaInstance & RedDokiaVueExpose & RedDokiaSvelteComponentInstance,
        'openView' | 'closeView' | 'updateView' | 'getLayoutState'
      >
    ) => {
      expect(typeof ctrlLike.openView).toBe('function');
      expect(typeof ctrlLike.closeView).toBe('function');
      expect(typeof ctrlLike.updateView).toBe('function');
      expect(typeof ctrlLike.getLayoutState).toBe('function');
    };

    checkControllerMethods(store.controller);
  });

  it('invokes event callbacks (onLayoutChange, onBeforeCloseView)', () => {
    const onLayoutChange = vi.fn();
    const onBeforeCloseView = vi.fn(() => false);

    const store = new RedDokiaStore({
      views: [
        { id: 'doc-1' },
        { id: 'doc-2', closable: true },
      ],
      onLayoutChange,
      onBeforeCloseView,
    });

    store.controller.updateView('doc-1', { title: 'Renamed Doc' });
    expect(store.getViewsMap().get('doc-1')?.title).toBe('Renamed Doc');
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

  it('supports Unified Zone Schema with 2x2 grid (contents omitted or nested), group options, and nested splits (SPEC 137)', () => {
    const grid2x2 = compileLayoutSchema({
      contents: {
        children: [
          {
            type: 'col',
            children: [['nw'], ['sw']],
          },
          {
            type: 'col',
            children: [['ne'], ['se']],
          },
        ],
      },
    });
    expect(grid2x2.orientation).toBe('horizontal');
    expect(grid2x2.children.length).toBe(2);
    expect(grid2x2.children[0].type).toBe('split');
    expect(grid2x2.children[1].type).toBe('split');

    const richZone = compileLayoutSchema({
      leftTopEdgeBar: { children: ['nav'], size: 220, fixed: true, minSize: 160 },
      contents: {
        type: 'row',
        children: [['doc-a'], ['doc-b']],
      },
      rightTopEdgeBar: { children: ['inspector'], size: 260, fixed: true },
      bottomLeftEdgeBar: { children: ['console'], size: 200, minSize: 120 },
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

  it('resolves semantic zone aliases (leftTopEdgeBar, contents, rightTopEdgeBar, bottomLeftEdgeBar, root) in controller operations (SPEC 137)', () => {
    const store = new RedDokiaStore({
      layout: {
        leftTopEdgeBar: ['nav'],
        contents: ['doc-1', 'doc-2'],
        rightTopEdgeBar: ['inspector'],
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

    store.controller.openView('doc-3', 'contents');
    const centerGrp = store
      .getAllGroups()
      .find((g) => g.isContentsRootGroup || g.role === 'document');
    expect(centerGrp?.views).toContain('doc-3');

    store.controller.setGroupOptions('leftTopEdgeBar', { locked: true });
    expect(store.getEdgeGroups().leftTopEdgeBar?.locked).toBe(true);
    store.controller.setGroupOptions('leftTopEdgeBar', { locked: false });

    store.controller.swapGroups('leftTopEdgeBar', 'rightTopEdgeBar');
    expect(store.getEdgeGroups().leftTopEdgeBar?.views).toEqual(['inspector']);
    expect(store.getEdgeGroups().rightTopEdgeBar?.views).toEqual(['nav']);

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
        leftTopEdgeBar: ['v-left'],
        contents: ['v-center'],
        rightTopEdgeBar: { children: ['v-right'], snap: true },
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

  it('enforces standardized intuitive defaults across locale, zone sizes, minSize, and priority (SPEC 138)', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'v-left', title: 'Left' },
        { id: 'v-center', title: 'Center' },
        { id: 'v-right', title: 'Right' },
      ],
      layout: {
        leftTopEdgeBar: ['v-left'],
        contents: ['v-center'],
        rightTopEdgeBar: ['v-right'],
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

    // 3. Context menu does not contain inline rename-tab (SPEC 156)
    const leftMenu = buildTabContextMenuItems(store, 'v-left', leftNode.id);
    const rightMenu = buildTabContextMenuItems(store, 'v-right', rightNode.id);
    expect(leftMenu.some((i) => i.id === 'rename-tab')).toBe(false);
    expect(rightMenu.some((i) => i.id === 'rename-tab')).toBe(false);
  });

  it('does not inject an implicit contents zone or promote edge groups to ContentsRootGroup when contents is omitted', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'explorer', title: 'Explorer' },
        { id: 'preview', title: 'Preview' },
      ],
      layout: {
        leftTopEdgeBar: ['explorer'],
        rightTopEdgeBar: ['preview'],
      },
    });

    const initialGroups = store.getAllGroups();
    expect(initialGroups.length).toBe(2);
    expect(initialGroups.some((g) => g.isContentsRootGroup)).toBe(false);

    // Closing the single-tab EdgeBar group collapses it instead of evicting the EdgeBar icon
    store.controller.closeView('explorer');
    expect(store.getEdgeGroups().leftTopEdgeBar?.collapsed).toBe(true);
  });

  it('collapses a single-tab drawer slot instead of evicting its EdgeBar icon', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'explorer', title: 'Explorer' },
        { id: 'outline', title: 'Outline' },
        { id: 'editor', title: 'Editor' },
        { id: 'copilot', title: 'Copilot' },
      ],
      layout: {
        leftTopEdgeBar: ['explorer'],
        leftBottomEdgeBar: ['outline'],
        rightTopEdgeBar: { children: ['copilot'], drawer: true },
        contents: ['editor'],
      },
    });

    expect(store.layoutState.edgeBars.left).toBe(true);
    expect(store.layoutState.edgeBars.right).toBe(true);
    expect(store.getEdgeGroups().leftTopEdgeBar?.views).toEqual(['explorer']);
    expect(store.getEdgeGroups().leftTopEdgeBar?.edgeBar).toBe(true);
    expect(store.getEdgeGroups().leftBottomEdgeBar?.views).toEqual(['outline']);
    expect(store.getEdgeGroups().leftBottomEdgeBar?.edgeBar).toBe(true);
    expect(store.getEdgeGroups().rightTopEdgeBar?.views).toEqual(['copilot']);

    store.controller.closeView('copilot');
    const rightGroup = store.getEdgeGroups().rightTopEdgeBar;
    expect(rightGroup).toBeTruthy();
    expect(rightGroup?.views).toEqual(['copilot']);
    expect(rightGroup?.collapsed).toBe(true);
  });

  it('keeps an empty contents group for renderEmptyContents when all unlocked tabs are closed in any order alongside a locked kiosk group (contents-and-kiosk regression)', () => {
    const createKioskStore = () =>
      new RedDokiaStore({
        views: [
          { id: 'scratchpad', title: 'Scratchpad' },
          { id: 'main-doc', title: 'Document A' },
          { id: 'readme-doc', title: 'Document B' },
          { id: 'live-preview', title: 'Locked Preview' },
        ],
        layout: {
          contents: {
            children: [
              { children: ['scratchpad'], size: 220 },
              ['main-doc', 'readme-doc'],
              {
                children: ['live-preview'],
                size: 260,
                showHeader: false,
                locked: true,
              },
            ],
          },
        },
      });

    // Order A: close Document A & B first, then Scratchpad
    const storeA = createKioskStore();
    expect(storeA.getAllGroups().length).toBe(3);
    storeA.controller.closeView('main-doc');
    storeA.controller.closeView('readme-doc');
    // Since Scratchpad is still open, Document group is pruned and 2 groups remain
    expect(storeA.getAllGroups().length).toBe(2);

    // Closing the last unlocked tab ('scratchpad') keeps an empty contents group (views: []) alongside Locked Preview
    storeA.controller.closeView('scratchpad');
    const groupsAfterAllClosedA = storeA.getAllGroups();
    expect(groupsAfterAllClosedA.length).toBe(2);
    expect(
      groupsAfterAllClosedA.find((g) => g.isContentsRootGroup)?.views
    ).toEqual([]);
    expect(groupsAfterAllClosedA.find((g) => g.locked)?.views).toEqual([
      'live-preview',
    ]);

    // Order B: close Scratchpad first, then Document A & B
    const storeB = createKioskStore();
    storeB.controller.closeView('scratchpad');
    expect(storeB.getAllGroups().length).toBe(2);
    storeB.controller.closeView('main-doc');
    storeB.controller.closeView('readme-doc');
    const groupsAfterAllClosedB = storeB.getAllGroups();
    expect(groupsAfterAllClosedB.length).toBe(2);
    expect(
      groupsAfterAllClosedB.find((g) => g.isContentsRootGroup)?.views
    ).toEqual([]);
    expect(groupsAfterAllClosedB.find((g) => g.locked)?.views).toEqual([
      'live-preview',
    ]);
  });

  it('keeps an empty contents group for renderEmptyContents when only closable: false views remain in sibling groups (SPEC 152)', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'explorer', title: 'Explorer', closable: false },
        { id: 'editor-a', title: 'Editor A' },
        { id: 'editor-b', title: 'Editor B' },
        { id: 'console', title: 'Console' },
      ],
      layout: {
        contents: {
          children: [
            ['explorer'],
            ['editor-a', 'editor-b'],
            ['console'],
          ],
        },
      },
    });

    expect(store.getAllGroups().length).toBe(3);

    // Close Editor A & B -> Console is still open, so Editor group is pruned (2 groups remain)
    store.controller.closeView('editor-a');
    store.controller.closeView('editor-b');
    expect(store.getAllGroups().length).toBe(2);

    // Close the last closable tab ('console') -> only 'explorer' (closable: false) remains in the sibling group,
    // so the emptied group is preserved as an empty contents root group (views: []) to trigger renderEmptyContents!
    store.controller.closeView('console');
    const groupsAfterAllClosableClosed = store.getAllGroups();
    expect(groupsAfterAllClosableClosed.length).toBe(2);
    expect(groupsAfterAllClosableClosed[0].views).toEqual(['explorer']);
    expect(groupsAfterAllClosableClosed[1].views).toEqual([]);
    expect(groupsAfterAllClosableClosed[1].isContentsRootGroup).toBe(true);
  });

  it('assigns equal default size weights (500) to all sibling children in contents when size is omitted', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'explorer' },
        { id: 'editor-a' },
        { id: 'editor-b' },
        { id: 'console' },
        { id: 'problems' },
      ],
      layout: {
        contents: {
          children: [
            ['explorer'],
            ['editor-a', 'editor-b'],
            {
              children: ['console', 'problems'],
              activeViewId: 'problems',
            },
          ],
        },
      },
    });

    const children = store.controller.getLayoutState().rootGrid.children;
    expect(children.length).toBe(3);
    expect(children.map((c) => c.size)).toEqual([500, 500, 500]);
  });

  it('supports topBar and statusBar directly in layout schema as boolean or object with renderRight (SPEC 153)', () => {
    const storeDefault = new RedDokiaStore({
      views: [{ id: 'editor' }],
      layout: {
        contents: ['editor'],
      },
    });
    expect(storeDefault.isTopBarEnabled()).toBe(false);
    expect(storeDefault.isStatusBarEnabled()).toBe(false);
    expect(storeDefault.getActiveTopBarSpec()).toBeNull();
    expect(storeDefault.getActiveStatusBarSpec()).toBeNull();

    const renderTopLeft = () => {};
    const renderTopRight = () => {};
    const renderStatusLeft = () => {};
    const renderStatusRight = () => {};
    const storeWithBars = new RedDokiaStore({
      views: [{ id: 'editor' }],
      layout: {
        topBar: {
          title: 'My IDE',
          logoText: 'ID',
          renderLeft: renderTopLeft,
          renderRight: renderTopRight,
        },
        contents: ['editor'],
        statusBar: {
          renderLeft: renderStatusLeft,
          renderRight: renderStatusRight,
        },
      },
    });

    expect(storeWithBars.isTopBarEnabled()).toBe(true);
    expect(storeWithBars.isStatusBarEnabled()).toBe(true);
    expect(storeWithBars.getActiveTopBarSpec()).toEqual({
      title: 'My IDE',
      logoText: 'ID',
      renderLeft: renderTopLeft,
      renderRight: renderTopRight,
    });
    expect(storeWithBars.getActiveStatusBarSpec()).toEqual({
      renderLeft: renderStatusLeft,
      renderRight: renderStatusRight,
    });
  });

  it('switches workspace layouts directly via controller.setLayout(layoutSchema) and resets back to initial layout (SPEC 154)', () => {
    const store = new RedDokiaStore({
      views: [{ id: 'editor' }, { id: 'debugger' }, { id: 'console' }],
      layout: {
        contents: ['editor'],
        rightTopEdgeBar: ['debugger'],
        bottomLeftEdgeBar: ['console'],
      },
    });

    expect(store.getEdgeGroups().rightTopEdgeBar?.views).toEqual(['debugger']);
    expect(store.getEdgeGroups().leftTopEdgeBar).toBeNull();

    // Switch layout at runtime via setLayout
    store.controller.setLayout({
      leftTopEdgeBar: { children: ['debugger'], size: 380 },
      contents: ['editor'],
      bottomLeftEdgeBar: ['console'],
    });

    expect(store.getEdgeGroups().leftTopEdgeBar?.views).toEqual(['debugger']);
    expect(store.getEdgeGroups().leftTopEdgeBar?.size).toBe(380);
    expect(store.getEdgeGroups().rightTopEdgeBar).toBeNull();

    // Reset layout restores initial layout
    store.controller.resetLayout();
    expect(store.getEdgeGroups().rightTopEdgeBar?.views).toEqual(['debugger']);
    expect(store.getEdgeGroups().leftTopEdgeBar).toBeNull();
  });

  it('supports renderEmptyContents inside layoutSchema (both top-level and inside contents object, SPEC 157)', () => {
    const emptyA = () => {};
    const emptyB = () => {};

    const store = new RedDokiaStore({
      views: [{ id: 'doc-1' }],
      layout: {
        contents: {
          children: ['doc-1'],
          renderEmptyContents: emptyA,
        },
      },
    });

    expect(store.getActiveEmptyContentsRenderer()).toBe(emptyA);

    store.controller.setLayout({
      contents: ['doc-1'],
      renderEmptyContents: emptyB,
    });

    expect(store.getActiveEmptyContentsRenderer()).toBe(emptyB);
  });
});
