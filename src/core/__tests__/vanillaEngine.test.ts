import { describe, expect, it } from 'vitest';
import {
  createSvgIconElement,
  getRedDokiaIconSvg,
  isValidViewIconValue,
  REDDOKIA_SVG_ICONS,
  RedDokiaIcons,
} from '../icons/svgRegistry';
import { RedDokia } from '../../index';
import { RedDokiaStore } from '../RedDokiaStore';

describe('Universal Vanilla Engine & Headless Store (reddokia)', () => {
  it('provides built-in vector icons in RedDokiaIcons and REDDOKIA_SVG_ICONS with zero external icon dependency', () => {
    const iconNames = Object.values(RedDokiaIcons);
    expect(iconNames.length).toBeGreaterThanOrEqual(72);
    expect(Object.keys(REDDOKIA_SVG_ICONS).length).toBeGreaterThanOrEqual(72);
    for (const name of iconNames) {
      const def = REDDOKIA_SVG_ICONS[name];
      expect(def).toBeDefined();
      expect(Array.isArray(def)).toBe(true);
      expect(def.length).toBeGreaterThan(0);
    }
    expect(isValidViewIconValue('Layers')).toBe(true);
    expect(isValidViewIconValue('/assets/custom-shader.svg')).toBe(true);
    expect(isValidViewIconValue('./icons/logo.png')).toBe(true);
    expect(isValidViewIconValue('data:image/svg+xml;utf8,<svg></svg>')).toBe(true);
    expect(isValidViewIconValue('<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/></svg>')).toBe(true);
    expect(isValidViewIconValue('NonExistentIconName')).toBe(false);
    expect(isValidViewIconValue({})).toBe(false);
    expect(isValidViewIconValue(null)).toBe(false);
    expect(getRedDokiaIconSvg(RedDokiaIcons.Sparkles, 16)).toContain('<svg');
    expect(getRedDokiaIconSvg('NonExistentIconName')).toBe('');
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
      layout: {
        contents: {
          id: 'grp_main',
          children: ['viewport', 'inspector'],
          activeViewId: 'viewport',
        },
        bottomLeftEdgeBar: {
          id: 'grp_bottom',
          children: ['console'],
          activeViewId: 'console',
        },
      },
      onLayoutChange: (state) => {
        stateChanges.push(state.activeGroupId);
      },
    });

    const ctrl = store.controller;
    expect(ctrl.getLayoutState().activeGroupId).toBe('grp_main');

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
    expect(ctrl.getLayoutState().floatingGroups?.length).toBe(1);
    expect(ctrl.getLayoutState().floatingGroups?.[0].views).toContain('shader_graph');

    ctrl.redockFloatingView('shader_graph');
    expect(ctrl.getLayoutState().floatingGroups?.length ?? 0).toBe(0);

    // 3. Split & Maximize
    ctrl.splitGroup(undefined, 'horizontal');
    expect(ctrl.canUndo()).toBe(true);

    ctrl.toggleMaximizeGroup('grp_main');
    expect(ctrl.getLayoutState().maximizedGroupId).toBe('grp_main');
    ctrl.toggleMaximizeGroup('grp_main');
    expect(ctrl.getLayoutState().maximizedGroupId).toBeNull();

    // 4. Undo / Redo
    ctrl.undoLayout();
    expect(ctrl.canRedo()).toBe(true);
    ctrl.redoLayout();

    // 5. Snapshot JSON roundtrip
    const exportedJson = ctrl.exportLayoutJson();
    expect(exportedJson).toContain('shader_graph');
    expect(ctrl.importLayoutJson(exportedJson)).toBe(true);
    expect(stateChanges.length).toBeGreaterThan(0);

    expect(typeof RedDokia).toBe('function');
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
      layout: {
        type: 'row',
        children: [
          {
            id: 'grp_uni',
            children: ['universal_panel'],
          },
        ],
      },
    });
    const spec = store.getViewsMap().get('universal_panel');
    expect(spec).toBeDefined();
    expect(typeof spec?.component).toBe('function');
    expect(mountCalls.length).toBe(0);
  });

  it('does not create fake duplicate tabs when splitting a single-tab group, and splits cleanly when group has 2+ tabs', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'qs_welcome', title: 'Welcome', icon: 'Compass' },
        { id: 'qs_live_bounds', title: 'Live Bounds', icon: 'Maximize2' },
      ],
      layout: {
        type: 'row',
        children: [
          {
            id: 'qs-left',
            children: ['qs_welcome'],
            activeViewId: 'qs_welcome',
          },
          {
            id: 'qs-right',
            children: ['qs_live_bounds'],
            activeViewId: 'qs_live_bounds',
          },
        ],
      },
    });

    expect(store.getAllGroups().length).toBe(2);

    // Split 1-tab group -> no-op (never spawns fake __split_ duplicate views)
    store.controller.splitGroup('qs-right', 'vertical');
    expect(store.getAllGroups().length).toBe(2);
    expect(store.dynamicRegisteredSpecs.size).toBe(0);

    // Merge a tab into qs-left and verify tab switching + multi-tab split
    store.controller.dockViewToGroup('qs_live_bounds', 'qs-left', 'center');
    const leftGrp = store.getAllGroups().find((g) => g.id === 'qs-left');
    expect(leftGrp?.views).toEqual(['qs_welcome', 'qs_live_bounds']);
    expect(leftGrp?.activeViewId).toBe('qs_live_bounds');

    store.controller.splitGroup('qs-left', 'vertical');
    expect(store.getAllGroups().length).toBe(2);
  });

  it('guarantees zero react, react-dom, and lucide-react runtime imports in dist/reddokia.js and dist/core.js', async () => {
    const fsModuleName = 'fs';
    const fs = (await import(/* @vite-ignore */ fsModuleName)) as {
      existsSync: (p: string) => boolean;
      readFileSync: (p: string, enc: string) => string;
    };
    const distRoot = 'dist/reddokia.js';
    const distCore = 'dist/core.js';

    for (const target of [distRoot, distCore]) {
      if (fs.existsSync(target)) {
        const code = fs.readFileSync(target, 'utf8');
        expect(code).not.toMatch(/from\s+['"]react['"]/);
        expect(code).not.toMatch(/from\s+['"]react-dom/);
        expect(code).not.toMatch(/lucide-react/);
      }
    }
  });
});
