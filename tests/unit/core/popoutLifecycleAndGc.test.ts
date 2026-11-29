import { describe, expect, it } from 'vitest';
import { removeViewFromPopoutWindows } from '../../../src/core/interactions/floatingUtils';
import { pruneClosedDynamicViews } from '../../../src/core/snapshotSerializer';
import { compileLayoutSchema } from '../../../src/core/treeOps';
import { buildTabContextMenuItems } from '../../../src/core/dom/TabContextMenuDom';
import {
  DEFAULT_REDDOKIA_POPOUT_FAVICON,
  resolvePopoutFaviconSource
} from '../../../src/core/dom/PopoutWindowDom';
import { RedDokiaStore } from '../../../src/core/RedDokiaStore';
import type {
  RedDokiaLayoutSchema,
  RedDokiaPopoutWindow
} from '../../../src/core/types';

describe('Phase 10: Multi-Tab Popout Lifecycle, Dynamic View GC Protection & Floating Context Menu', () => {
  it('removes only the target tab from a multi-tab popout window while preserving sibling tabs and window id', () => {
    const initialPopouts: RedDokiaPopoutWindow[] = [
      {
        id: 'popout-grp-1',
        viewId: 'v1',
        views: ['v1', 'v2', 'v3'],
        width: 720,
        height: 520
      }
    ];

    const afterRemoveInactive = removeViewFromPopoutWindows(
      initialPopouts,
      'v2',
      ['v3', 'v1']
    );
    expect(afterRemoveInactive.length).toBe(1);
    expect(afterRemoveInactive[0].id).toBe('popout-grp-1');
    expect(afterRemoveInactive[0].viewId).toBe('v1');
    expect(afterRemoveInactive[0].views).toEqual(['v1', 'v3']);

    const afterRemoveActive = removeViewFromPopoutWindows(
      afterRemoveInactive,
      'v1',
      ['v3']
    );
    expect(afterRemoveActive.length).toBe(1);
    expect(afterRemoveActive[0].id).toBe('popout-grp-1');
    expect(afterRemoveActive[0].viewId).toBe('v3');
    expect(afterRemoveActive[0].views).toEqual(['v3']);

    const afterRemoveLast = removeViewFromPopoutWindows(
      afterRemoveActive,
      'v3'
    );
    expect(afterRemoveLast.length).toBe(0);
  });

  it('protects popped-out dynamic runtimeViews from being garbage-collected when closing another tab', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'row',
      children: [{ id: 'g_main', size: 1000, children: ['base_1'] }]
    };
    const rootGrid = compileLayoutSchema(schema);
    const cleanedUpIds: string[] = [];

    const pruned = pruneClosedDynamicViews(
      rootGrid,
      {
        dyn_popped_out: {
          templateId: 'base_1',
          title: 'Popped Out Dynamic View'
        },
        dyn_truly_closed: {
          templateId: 'base_1',
          title: 'Closed Dynamic View'
        }
      },
      undefined,
      { base_1: { id: 'base_1', title: 'Base 1' } },
      vId => cleanedUpIds.push(vId),
      ['dyn_popped_out']
    );

    expect(pruned).toBeDefined();
    expect(pruned?.dyn_popped_out).toBeDefined();
    expect(pruned?.dyn_truly_closed).toBeUndefined();
    expect(cleanedUpIds).toEqual(['dyn_truly_closed']);
  });

  it('renders accurate floating vs grid actions in TabContextMenu regardless of custom groupId naming', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'v1', title: 'View 1' },
        { id: 'v2', title: 'View 2' },
        { id: 'v3', title: 'View 3' },
        { id: 'v4', title: 'View 4' }
      ],
      layout: {
        type: 'row',
        children: [
          {
            id: 'grid_editor_1',
            size: 1000,
            children: ['v1', 'v2'],
            activeViewId: 'v1'
          }
        ]
      }
    });

    store.setLayoutState(
      prev => ({
        ...prev,
        floatingGroups: [
          {
            id: 'custom_detached_inspector',
            top: 40,
            left: 40,
            width: 360,
            height: 260,
            views: ['v3', 'v4'],
            activeViewId: 'v3',
            zOrder: 1
          }
        ]
      })
    );

    const floatingItems = buildTabContextMenuItems(
      store,
      'v3',
      'custom_detached_inspector'
    );
    const floatingLabels = floatingItems.map(i => i.label).join(' | ');

    expect(floatingLabels).toContain('Re-dock to Grid');
    expect(floatingLabels).toContain('Re-dock All Tabs to Grid');
    expect(floatingLabels).toContain('Pop-out Entire Group');

    const gridItems = buildTabContextMenuItems(store, 'v1', 'grid_editor_1');
    const gridLabels = gridItems.map(i => i.label).join(' | ');

    expect(gridLabels).toContain('Float Entire Group');
    expect(gridLabels).toContain('Pop-out Entire Group');
    expect(gridLabels).toContain('Maximize / Restore Group');
  });

  it('resolves popout favicon priority: custom popoutFavicon > host icon > built-in RedDokia SVG fallback', () => {
    const baseHref = 'https://example.com/app/workspace';

    // 1. Explicit popoutFavicon always takes priority over host icon and resolves relative URLs
    const customSvg = resolvePopoutFaviconSource(
      '/brand/custom.svg',
      true,
      baseHref
    );
    expect(customSvg).toEqual({
      mode: 'custom',
      href: 'https://example.com/brand/custom.svg',
      isSvg: true
    });

    const customPng = resolvePopoutFaviconSource(
      './icon.png',
      false,
      baseHref
    );
    expect(customPng).toEqual({
      mode: 'custom',
      href: 'https://example.com/app/icon.png',
      isSvg: false
    });

    // 2. When popoutFavicon is omitted and host has <link rel*="icon">, inherit host icon
    const inherited = resolvePopoutFaviconSource(undefined, true, baseHref);
    expect(inherited).toEqual({ mode: 'host' });

    // 3. When neither popoutFavicon nor host icon exists, fall back to built-in RedDokia SVG
    const fallback = resolvePopoutFaviconSource('   ', false, baseHref);
    expect(fallback).toEqual({
      mode: 'default',
      href: DEFAULT_REDDOKIA_POPOUT_FAVICON,
      isSvg: true
    });
    expect(DEFAULT_REDDOKIA_POPOUT_FAVICON.startsWith('data:image/svg+xml;charset=utf-8,')).toBe(true);
  });

  it('blocks floatGroup and popoutGroup on EdgeBar-managed groups while allowing single-view floatView and popoutView', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'doc1', title: 'Document 1' },
        { id: 'edge1', title: 'Edge Panel 1' },
        { id: 'edge2', title: 'Edge Panel 2' }
      ],
      layout: {
        contents: { children: [['doc1']] },
        rightTopEdgeBar: { children: ['edge1', 'edge2'], size: 260 }
      }
    });

    const edgeGroupId = store
      .getAllGroups()
      .find(g => g.edgeSlot === 'right-top')!.id;

    // EdgeBar group-level float / popout must be ignored
    store.floatGroup(edgeGroupId);
    expect(store.layoutState.floatingGroups || []).toHaveLength(0);

    store.popoutGroup(edgeGroupId);
    expect(store.popoutWindows).toHaveLength(0);

    // Individual EdgeBar tool window floatView must still work and keep originEdgeSlot
    store.floatView('edge1');
    const floats = store.layoutState.floatingGroups || [];
    expect(floats).toHaveLength(1);
    expect(floats[0].views).toEqual(['edge1']);
    expect(floats[0].originEdgeSlot).toBe('right-top');

    // Converting that single EdgeBar floating window to a pop-out must still work
    store.popoutGroup(floats[0].id);
    expect(store.layoutState.floatingGroups || []).toHaveLength(0);
    expect(store.popoutWindows).toHaveLength(1);
    expect(store.popoutWindows[0].views).toEqual(['edge1']);
    expect(store.popoutWindows[0].originEdgeSlot).toBe('right-top');
  });

  it('auto-collapses an EdgeBar slot when its active view is floated or popped out so the next sibling item does not unexpectedly open', () => {
    // 1. Direct popoutView of active EdgeBar view collapses the EdgeBar slot
    const storePopout = new RedDokiaStore({
      views: [
        { id: 'doc1', title: 'Document 1' },
        { id: 'edge1', title: 'Edge Panel 1' },
        { id: 'edge2', title: 'Edge Panel 2' }
      ],
      layout: {
        contents: { children: [['doc1']] },
        rightTopEdgeBar: { children: ['edge1', 'edge2'], size: 260 }
      }
    });

    const edgeBeforePopout = storePopout
      .getAllGroups()
      .find(g => g.edgeSlot === 'right-top');
    expect(edgeBeforePopout?.collapsed).toBeFalsy();
    expect(edgeBeforePopout?.activeViewId).toBe('edge1');

    storePopout.popoutView('edge1');
    const edgeAfterPopout = storePopout
      .getAllGroups()
      .find(g => g.edgeSlot === 'right-top');
    expect(edgeAfterPopout?.views).toEqual(['edge2']);
    expect(edgeAfterPopout?.collapsed).toBe(true);

    // 2. floatView of active EdgeBar view also collapses the EdgeBar slot
    const storeFloat = new RedDokiaStore({
      views: [
        { id: 'doc1', title: 'Document 1' },
        { id: 'edge1', title: 'Edge Panel 1' },
        { id: 'edge2', title: 'Edge Panel 2' }
      ],
      layout: {
        contents: { children: [['doc1']] },
        rightTopEdgeBar: { children: ['edge1', 'edge2'], size: 260 }
      }
    });

    storeFloat.floatView('edge1');
    const edgeAfterFloat = storeFloat
      .getAllGroups()
      .find(g => g.edgeSlot === 'right-top');
    expect(edgeAfterFloat?.views).toEqual(['edge2']);
    expect(edgeAfterFloat?.collapsed).toBe(true);

    // 3. Detaching an INACTIVE EdgeBar view leaves the currently open active view expanded
    const storeInactive = new RedDokiaStore({
      views: [
        { id: 'doc1', title: 'Document 1' },
        { id: 'edge1', title: 'Edge Panel 1' },
        { id: 'edge2', title: 'Edge Panel 2' }
      ],
      layout: {
        contents: { children: [['doc1']] },
        rightTopEdgeBar: { children: ['edge1', 'edge2'], size: 260 }
      }
    });

    storeInactive.popoutView('edge2');
    const edgeAfterInactive = storeInactive
      .getAllGroups()
      .find(g => g.edgeSlot === 'right-top');
    expect(edgeAfterInactive?.views).toEqual(['edge1']);
    expect(edgeAfterInactive?.activeViewId).toBe('edge1');
    expect(edgeAfterInactive?.collapsed).toBeFalsy();
  });
});
