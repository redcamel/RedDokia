import { describe, expect, it } from 'vitest';
import { buildTabContextMenuItems } from '../dom/TabContextMenuDom';
import { buildWorkbenchCommands } from '../interactions/CommandRegistry';
import { RedDokiaStore } from '../RedDokiaStore';
import {
  isVueComponentDefinition,
  normalizeVueViews,
} from '../../vue/RedDokiaVue';
import {
  mountSvelteViewComponent,
  normalizeSvelteViews,
} from '../../svelte/RedDokiaSvelte';

describe('Stage 1: Single Core Engine Stabilization (C-01 ~ C-05)', () => {
  it('[C-01] evicts and cleans up dynamically registered views across closeView, closeOtherViews, closeViewsToRight, closeSavedViews, closeAllViews, and resetLayout', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'base_1', title: 'Base 1', icon: 'Box' },
        { id: 'base_2', title: 'Base 2', icon: 'Layers' },
      ],
      defaultLayout: {
        type: 'row',
        children: [
          {
            type: 'group',
            id: 'grp_main',
            views: ['base_1', 'base_2'],
            activeViewId: 'base_1',
          },
        ],
      },
    });

    const ctrl = store.controller;

    // 1. Single dynamic view close
    ctrl.registerView(
      { id: 'dyn_single', title: 'Dynamic Single', icon: 'Code2' },
      { open: true, targetGroupId: 'grp_main' }
    );
    expect(store.everMountedViewIds.has('dyn_single')).toBe(true);
    expect(store.dynamicRegisteredSpecs.has('dyn_single')).toBe(true);

    ctrl.closeView('dyn_single');
    expect(store.everMountedViewIds.has('dyn_single')).toBe(false);
    expect(store.dynamicRegisteredSpecs.has('dyn_single')).toBe(false);

    // 2. closeOtherViews dynamic eviction
    ctrl.registerView(
      { id: 'dyn_other_1', title: 'Dynamic Other 1' },
      { open: true, targetGroupId: 'grp_main' }
    );
    ctrl.registerView(
      { id: 'dyn_other_2', title: 'Dynamic Other 2' },
      { open: true, targetGroupId: 'grp_main' }
    );
    expect(store.everMountedViewIds.has('dyn_other_1')).toBe(true);
    expect(store.everMountedViewIds.has('dyn_other_2')).toBe(true);

    ctrl.closeOtherViews('grp_main', 'base_1');
    expect(store.everMountedViewIds.has('dyn_other_1')).toBe(false);
    expect(store.everMountedViewIds.has('dyn_other_2')).toBe(false);
    expect(store.dynamicRegisteredSpecs.has('dyn_other_1')).toBe(false);
    expect(store.dynamicRegisteredSpecs.has('dyn_other_2')).toBe(false);

    // 3. closeViewsToRight dynamic eviction
    ctrl.registerView(
      { id: 'dyn_right_1', title: 'Dynamic Right 1' },
      { open: true, targetGroupId: 'grp_main' }
    );
    expect(store.everMountedViewIds.has('dyn_right_1')).toBe(true);

    ctrl.closeViewsToRight('grp_main', 'base_1');
    expect(store.everMountedViewIds.has('dyn_right_1')).toBe(false);
    expect(store.dynamicRegisteredSpecs.has('dyn_right_1')).toBe(false);

    // 4. closeSavedViews dynamic eviction
    ctrl.registerView(
      { id: 'dyn_saved', title: 'Dynamic Saved', dirty: false },
      { open: true, targetGroupId: 'grp_main' }
    );
    ctrl.registerView(
      { id: 'dyn_dirty', title: 'Dynamic Dirty', dirty: true },
      { open: true, targetGroupId: 'grp_main' }
    );
    ctrl.closeSavedViews('grp_main');
    expect(store.everMountedViewIds.has('dyn_saved')).toBe(false);
    expect(store.everMountedViewIds.has('dyn_dirty')).toBe(true);

    // 5. closeAllViews dynamic eviction
    ctrl.setViewDirty('dyn_dirty', false);
    ctrl.closeAllViews('grp_main');
    expect(store.everMountedViewIds.has('dyn_dirty')).toBe(false);
    expect(store.dynamicRegisteredSpecs.has('dyn_dirty')).toBe(false);

    // 6. resetLayout dynamic eviction (including auto-duplicated split view)
    ctrl.openView('base_1', 'grp_main');
    ctrl.splitGroup('grp_main', 'horizontal');
    const allGroupsAfterSplit = store.getAllGroups();
    expect(allGroupsAfterSplit.length).toBe(2);
    expect(store.dynamicRegisteredSpecs.size).toBe(1);

    ctrl.resetLayout();
    expect(store.dynamicRegisteredSpecs.size).toBe(0);
  });

  it('[C-02] preserves rootGrid immutability during temporary drawerSizeOverrides in solveGeometry()', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'explorer', title: 'Explorer', icon: 'FolderTree' },
        { id: 'editor', title: 'Editor', icon: 'Code2' },
      ],
      edgeDrawerSlots: ['left-top'],
      defaultLayout: {
        type: 'row',
        children: [
          {
            type: 'group',
            id: 'grp_left',
            edgeSlot: 'left-top',
            size: 260,
            views: ['explorer'],
            activeViewId: 'explorer',
          },
          {
            type: 'group',
            id: 'grp_center',
            centerStage: true,
            size: 740,
            views: ['editor'],
            activeViewId: 'editor',
          },
        ],
      },
    });

    const initialLeftGroup = store
      .getAllGroups()
      .find((g) => g.id === 'grp_left');
    expect(initialLeftGroup?.size).toBe(260);

    // Simulate active 120fps drawer resize override (note: dark theme islandGap=6 subtracts 6px from drawer width)
    const baseGeom = store.solveGeometry();
    const baseWidth = baseGeom.groupRects['grp_left'].width;

    store.drawerSizeOverrides = { 'left-top': 420 };
    const geomDuringDrag = store.solveGeometry();
    expect(geomDuringDrag.groupRects['grp_left'].width).toBe(420 - 6);

    // Verify that layoutState.rootGrid was NOT mutated in-place during solveGeometry()
    const leftGroupInState = store
      .getAllGroups()
      .find((g) => g.id === 'grp_left');
    expect(leftGroupInState?.size).toBe(260);

    // Clear override -> geometry immediately reflects committed state
    store.drawerSizeOverrides = {};
    const geomAfterClear = store.solveGeometry();
    expect(geomAfterClear.groupRects['grp_left'].width).toBe(baseWidth);
  });

  it('[C-04] localizes all built-in CommandRegistry labels and toasts cleanly in both ko and en locales with zero hardcoded Korean in English mode', () => {
    const store = new RedDokiaStore({
      locale: 'en',
      views: [{ id: 'v1', title: 'Main View', icon: 'Box' }],
      presets: [
        {
          id: 'default',
          label: 'Default Workspace',
          layout: {
            type: 'row',
            children: [{ id: 'g1', views: ['v1'] }],
          },
        },
      ],
    });

    const enCommands = buildWorkbenchCommands(store, () => {});
    expect(enCommands.length).toBeGreaterThan(15);

    const hasHangul = (str: string) => /[가-힣]/.test(str);
    for (const cmd of enCommands) {
      expect(
        hasHangul(cmd.label),
        `Expected English command label without Korean characters, got: "${cmd.label}" (id: ${cmd.id})`
      ).toBe(false);
    }

    const enStrings = store.getLocaleStrings();
    expect(hasHangul(enStrings.quickSwitcherTitle || '')).toBe(false);
    expect(hasHangul(enStrings.toastLayoutJsonCopied || '')).toBe(false);

    // Switch to 'ko' at runtime and verify Korean labels
    store.controller.setLocale('ko');
    expect(store.controller.getLocale()).toBe('ko');
    const koCommands = buildWorkbenchCommands(store, () => {});
    const mruCmd = koCommands.find((c) => c.id === 'focus:mru-view');
    expect(mruCmd?.label).toContain('최근 사용 뷰');
  });

  it('[C-06] marks pruned groupRects as collapsed=true in reused geometryBuffer when merging step01-quickstart right panel into left panel', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'qs-welcome', title: 'Welcome.ts', icon: 'Sparkles' },
        { id: 'qs-inspector', title: 'LiveBounds.ts', icon: 'Activity' },
      ],
      defaultLayout: {
        type: 'row',
        children: [
          {
            id: 'qs-left',
            size: 620,
            centerStage: true,
            views: ['qs-welcome'],
            activeViewId: 'qs-welcome',
          },
          {
            id: 'qs-right',
            size: 380,
            views: ['qs-inspector'],
            activeViewId: 'qs-inspector',
          },
        ],
      },
    });

    // 1. Initial solve populates both qs-left and qs-right in the reusable geometryBuffer
    const initialGeom = store.solveGeometry();
    expect(initialGeom.groupRects['qs-left'].collapsed).toBe(false);
    expect(initialGeom.groupRects['qs-right'].collapsed).toBe(false);
    expect(initialGeom.viewRects['qs-inspector'].visible).toBe(true);
    expect(initialGeom.viewRects['qs-inspector'].groupId).toBe('qs-right');

    // 2. Merge right panel ('qs-inspector') into left panel ('qs-left') via dockViewToGroup('qs-inspector', 'qs-left', 'center')
    store.controller.dockViewToGroup('qs-inspector', 'qs-left', 'center');

    // 3. Re-solve geometry using the same in-place geometryBuffer
    const mergedGeom = store.solveGeometry();

    // Pruned group 'qs-right' MUST be marked collapsed=true so GridGroupDom.sync removes its DOM and does NOT steal qs-inspector's hostEl!
    expect(mergedGeom.groupRects['qs-right'].collapsed).toBe(true);
    expect(mergedGeom.groupRects['qs-right'].width).toBe(0);
    expect(mergedGeom.groupRects['qs-left'].collapsed).toBe(false);
    expect(mergedGeom.groupRects['qs-left'].node.views).toEqual([
      'qs-welcome',
      'qs-inspector',
    ]);
    expect(mergedGeom.groupRects['qs-left'].node.activeViewId).toBe(
      'qs-inspector'
    );
    expect(mergedGeom.viewRects['qs-inspector'].visible).toBe(true);
    expect(mergedGeom.viewRects['qs-inspector'].groupId).toBe('qs-left');
    expect(mergedGeom.viewRects['qs-inspector'].width).toBeGreaterThan(500);
    expect(mergedGeom.viewRects['qs-inspector'].height).toBeGreaterThan(200);
  });

  it('[C-07] immediately closes the context menu and notifies listeners when a context menu item is clicked', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'v1', title: 'Alpha' },
        { id: 'v2', title: 'Beta' },
      ],
      defaultLayout: {
        type: 'row',
        children: [
          {
            id: 'g1',
            views: ['v1', 'v2'],
            activeViewId: 'v1',
          },
        ],
      },
    });

    store.contextMenu = { x: 100, y: 120, viewId: 'v1', groupId: 'g1' };
    let contextMenuDuringNotify: unknown = 'unset';
    store.subscribe(() => {
      contextMenuDuringNotify = store.contextMenu;
    });

    const items = buildTabContextMenuItems(store, 'v1', 'g1');
    const pinItem = items.find((i) => i.id === 'toggle-pin');
    expect(pinItem).toBeDefined();

    pinItem!.onClick();

    expect(store.contextMenu).toBeNull();
    expect(contextMenuDuringNotify).toBeNull();
  });
});

describe('Stage 2: Framework Adapter Bridge Verification (Vue 3 & Svelte 4/5)', () => {
  it('[A-02] classifies Vue component definitions vs 2-argument Vanilla mount functions in normalizeVueViews', () => {
    const vanillaMount = (_el: HTMLElement, _ctx: any) => () => {};
    const vueObjectComp = { name: 'MyVuePanel', setup() {} };
    const vueFuncComp = (props: any) => props.viewId;

    expect(isVueComponentDefinition(vueObjectComp)).toBe(true);
    expect(isVueComponentDefinition(vueFuncComp)).toBe(true);
    expect(isVueComponentDefinition(vanillaMount)).toBe(false);

    const normalized = normalizeVueViews([
      { id: 'v_vanilla', title: 'Vanilla', component: vanillaMount },
      { id: 'v_vue_obj', title: 'Vue Obj', component: vueObjectComp as any },
      { id: 'v_vue_fn', title: 'Vue Fn', component: vueFuncComp as any },
    ]) as any[];

    expect(typeof normalized[0].mount).toBe('function');
    expect(normalized[1].mount).toBeUndefined();
    expect(normalized[1].component).toBe(vueObjectComp);
    expect(normalized[2].mount).toBeUndefined();
    expect(normalized[2].component).toBe(vueFuncComp);
  });

  it('[A-03] bridges Svelte 4 class components, Svelte 5 factory components, and 2-arg Vanilla mount functions with full update/unmount lifecycle', () => {
    const events: string[] = [];

    class MockSvelte4Component {
      public options: any;
      constructor(options: { target: HTMLElement; props: any }) {
        this.options = options;
        events.push(`s4:mount:${options.props.viewId}`);
      }
      $set(nextProps: any) {
        events.push(`s4:update:${nextProps.width}x${nextProps.height}`);
      }
      $destroy() {
        events.push('s4:destroy');
      }
    }

    const mockSvelte5Factory = ({ props }: { target: HTMLElement; props: any }) => {
      events.push(`s5:mount:${props.viewId}`);
      return {
        update(nextProps: any) {
          events.push(`s5:update:${nextProps.width}x${nextProps.height}`);
        },
        unmount() {
          events.push('s5:unmount');
        },
      };
    };

    const normalized = normalizeSvelteViews([
      {
        id: 'svelte4_view',
        title: 'Svelte 4',
        component: MockSvelte4Component as any,
      },
      {
        id: 'svelte5_view',
        title: 'Svelte 5',
        component: mockSvelte5Factory as any,
      },
    ]) as any[];

    expect(typeof normalized[0].mount).toBe('function');
    expect(typeof normalized[1].mount).toBe('function');

    const fakeContainer = {} as HTMLElement;
    const lc4 = mountSvelteViewComponent(MockSvelte4Component, fakeContainer, {
      viewId: 'svelte4_view',
      width: 400,
      height: 300,
    } as any) as any;
    lc4.update({ viewId: 'svelte4_view', width: 640, height: 480 });
    lc4.unmount();

    const lc5 = mountSvelteViewComponent(mockSvelte5Factory, fakeContainer, {
      viewId: 'svelte5_view',
      width: 500,
      height: 350,
    } as any) as any;
    lc5.update({ viewId: 'svelte5_view', width: 800, height: 600 });
    lc5.unmount();

    expect(events).toEqual([
      's4:mount:svelte4_view',
      's4:update:640x480',
      's4:destroy',
      's5:mount:svelte5_view',
      's5:update:800x600',
      's5:unmount',
    ]);
  });
});
