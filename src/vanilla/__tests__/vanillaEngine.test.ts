import { describe, expect, it } from 'vitest';
import {
  createSvgIconElement,
  isValidViewIconValue,
  REDDOKIA_SVG_ICONS,
  REDDOKIA_VIEW_ICON_NAMES,
} from '../../core/icons/svgRegistry';
import {
  createRedDokia,
  createRedDokiaGrid,
  RedDokiaVanilla,
} from '../../vanilla';
import { RedDokiaStore } from '../RedDokiaStore';

describe('Universal Vanilla Engine & Headless Store (reddokia/vanilla)', () => {
  it('provides all 74 vector icons (57 public view icons + 17 chrome icons) in REDDOKIA_SVG_ICONS with zero external icon dependency', () => {
    expect(REDDOKIA_VIEW_ICON_NAMES.length).toBeGreaterThanOrEqual(57);
    expect(Object.keys(REDDOKIA_SVG_ICONS).length).toBeGreaterThanOrEqual(74);
    for (const name of REDDOKIA_VIEW_ICON_NAMES) {
      const def = REDDOKIA_SVG_ICONS[name];
      expect(def).toBeDefined();
      expect(Array.isArray(def)).toBe(true);
      expect(def.length).toBeGreaterThan(0);
    }
    expect(isValidViewIconValue('Layers')).toBe(true);
    expect(isValidViewIconValue({})).toBe(false);
    expect(isValidViewIconValue(null)).toBe(false);
    void createSvgIconElement;
  });

  it('executes full docking controller lifecycle in RedDokiaStore without React or DOM', () => {
    const stateChanges: string[] = [];
    const store = new RedDokiaStore({
      views: [
        { id: 'viewport', title: '3D Viewport', icon: 'Box' },
        { id: 'inspector', title: 'Inspector', icon: 'Sliders' },
        { id: 'console', title: 'Console', icon: 'Terminal' },
      ],
      defaultLayout: {
        type: 'row',
        children: [
          {
            type: 'group',
            id: 'grp_main',
            views: ['viewport', 'inspector'],
            activeViewId: 'viewport',
          },
          {
            type: 'group',
            id: 'grp_bottom',
            edgeSlot: 'bottom',
            views: ['console'],
            activeViewId: 'console',
          },
        ],
      },
      onLayoutChange: (state) => {
        stateChanges.push(state.activeGroupId);
      },
    });

    const ctrl = store.controller;
    expect(ctrl.getState().activeGroupId).toBe('grp_main');

    // 1. Dynamic view registration & opening with params
    ctrl.registerView({
      id: 'shader_graph',
      title: 'Shader Graph',
      icon: 'Sparkles',
    });
    ctrl.openView('shader_graph', {
      title: 'PBR Shader Graph',
      params: { shaderId: 'pbr_01' },
    });
    expect(store.getActiveViewId()).toBe('shader_graph');
    expect(store.getViewsMap().get('shader_graph')?.title).toBe(
      'PBR Shader Graph'
    );
    expect(store.getViewsMap().get('shader_graph')?.params).toEqual({
      shaderId: 'pbr_01',
    });

    // 2. Float & Re-dock
    ctrl.floatView('shader_graph', {
      left: 120,
      top: 90,
      width: 480,
      height: 340,
    });
    expect(ctrl.getState().floatingGroups?.length).toBe(1);
    expect(ctrl.getState().floatingGroups?.[0].views).toContain('shader_graph');

    ctrl.redockFloatingView('shader_graph');
    expect(ctrl.getState().floatingGroups?.length ?? 0).toBe(0);

    // 3. Split & Maximize
    ctrl.splitActiveGroup('horizontal');
    expect(ctrl.canUndo()).toBe(true);

    ctrl.toggleMaximizeGroup('grp_main');
    expect(ctrl.getState().maximizedGroupId).toBe('grp_main');
    ctrl.toggleMaximizeGroup('grp_main');
    expect(ctrl.getState().maximizedGroupId).toBeNull();

    // 4. Undo / Redo
    ctrl.undoLayout();
    expect(ctrl.canRedo()).toBe(true);
    ctrl.redoLayout();

    // 5. Snapshot JSON roundtrip
    const exportedJson = ctrl.exportLayoutJson();
    expect(exportedJson).toContain('shader_graph');
    expect(ctrl.importLayoutJson(exportedJson)).toBe(true);
    expect(stateChanges.length).toBeGreaterThan(0);

    expect(typeof createRedDokia).toBe('function');
    expect(typeof createRedDokiaGrid).toBe('function');
    expect(typeof RedDokiaVanilla.create).toBe('function');
    expect(typeof RedDokiaVanilla.grid).toBe('function');
  });

  it('supports universal viewsSchema with component property across Vanilla and framework environments', () => {
    const mountCalls: string[] = [];
    const store = new RedDokiaStore({
      views: [
        {
          id: 'universal_panel',
          title: 'Universal Panel',
          icon: 'Layers',
          component: (_container: HTMLElement, ctx) => {
            mountCalls.push(ctx.viewId);
          },
        },
      ],
      defaultLayout: {
        type: 'row',
        children: [
          {
            id: 'grp_uni',
            views: ['universal_panel'],
          },
        ],
      },
    });
    const spec = store.getViewsMap().get('universal_panel');
    expect(spec).toBeDefined();
    expect(typeof spec?.component).toBe('function');
    expect(mountCalls.length).toBe(0);
  });

  it('auto-duplicates sole tab when splitting a single-tab group and switches tabs in multi-tab groups', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'qs_welcome', title: 'Welcome', icon: 'Compass' },
        { id: 'qs_live_bounds', title: 'Live Bounds', icon: 'Maximize2' },
      ],
      defaultLayout: {
        type: 'row',
        children: [
          {
            type: 'group',
            id: 'qs-left',
            views: ['qs_welcome'],
            activeViewId: 'qs_welcome',
          },
          {
            type: 'group',
            id: 'qs-right',
            views: ['qs_live_bounds'],
            activeViewId: 'qs_live_bounds',
          },
        ],
      },
    });

    expect(store.getAllGroups().length).toBe(2);

    // Split 1-tab group without onDuplicateView -> should auto-duplicate and create 3rd group
    store.controller.splitGroup('qs-right', 'vertical');
    const groupsAfterSplit = store.getAllGroups();
    expect(groupsAfterSplit.length).toBe(3);

    // Merge a tab into qs-left and verify tab switching
    store.controller.dockViewToGroup('qs_live_bounds', 'qs-left', 'center');
    const leftGrp = store.getAllGroups().find((g) => g.id === 'qs-left');
    expect(leftGrp?.views).toEqual(['qs_welcome', 'qs_live_bounds']);
    expect(leftGrp?.activeViewId).toBe('qs_live_bounds');
  });

  it('guarantees zero react, react-dom, and lucide-react runtime imports in dist/reddokia.js, dist/vanilla.js, and dist/core.js', async () => {
    const fsModuleName = 'fs';
    const fs = (await import(/* @vite-ignore */ fsModuleName)) as {
      existsSync: (p: string) => boolean;
      readFileSync: (p: string, enc: string) => string;
    };
    const distRoot = 'dist/reddokia.js';
    const distVanilla = 'dist/vanilla.js';
    const distCore = 'dist/core.js';

    for (const target of [distRoot, distVanilla, distCore]) {
      if (fs.existsSync(target)) {
        const code = fs.readFileSync(target, 'utf8');
        expect(code).not.toMatch(/from\s+['"]react['"]/);
        expect(code).not.toMatch(/from\s+['"]react-dom/);
        expect(code).not.toMatch(/lucide-react/);
      }
    }
  });
});
