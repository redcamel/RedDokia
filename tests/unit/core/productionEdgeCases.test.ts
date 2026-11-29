import { describe, expect, it } from 'vitest';
import { RedDokiaStore } from '../../../src/core/RedDokiaStore';
import type { RedDokiaGroupNode, RedDokiaLayoutNode, RedDokiaViewSchema } from '../../../src/core/types';

function findGroupWithView(node: RedDokiaLayoutNode, viewId: string): RedDokiaGroupNode | null {
  if (node.type === 'group') {
    return node.views.includes(viewId) ? node : null;
  }
  for (const child of node.children) {
    const found = findGroupWithView(child, viewId);
    if (found) return found;
  }
  return null;
}

const VIEWS: RedDokiaViewSchema[] = [
  { id: 'v1', title: 'View 1' },
  { id: 'v2', title: 'View 2' },
];

describe('Production edge-case hardening (SPEC_175)', () => {
  it('clamps floating windows inside the container when viewport shrinks to narrow/mobile dimensions', () => {
    const store = new RedDokiaStore({
      views: VIEWS,
      layout: {
        contents: ['v1', 'v2'],
      },
    });
    store.setContainerSize(1440, 900);

    store.floatView('v2', { left: 820, top: 480, width: 560, height: 420 });
    expect(store.layoutState.floatingGroups).toHaveLength(1);
    expect(store.layoutState.floatingGroups![0].left).toBe(820);

    // Shrink container to mobile viewport width (390x844)
    store.setContainerSize(390, 844);
    const fg = store.layoutState.floatingGroups![0];

    expect(fg.width).toBeLessThanOrEqual(390 - 16);
    expect(fg.height).toBeLessThanOrEqual(844 - 16);
    expect(fg.left).toBeGreaterThanOrEqual(0);
    expect(fg.left + fg.width).toBeLessThanOrEqual(390);
    expect(fg.top).toBeGreaterThanOrEqual(0);
    expect(fg.top + fg.height).toBeLessThanOrEqual(844);
  });

  it('does not reallocate floatingGroups array when container resize requires no clamping', () => {
    const store = new RedDokiaStore({
      views: VIEWS,
      layout: {
        contents: ['v1', 'v2'],
      },
    });
    store.setContainerSize(1440, 900);
    store.floatView('v2', { left: 40, top: 40, width: 300, height: 240 });
    const prevRef = store.layoutState.floatingGroups;

    store.setContainerSize(1200, 800);
    expect(store.layoutState.floatingGroups).toBe(prevRef);
  });

  it('memoizes getViewsMap, getViewsRecord, getActiveTheme, and getLocaleStrings until state changes', () => {
    const store = new RedDokiaStore({
      views: VIEWS,
      layout: { contents: ['v1', 'v2'] },
    });

    const map1 = store.getViewsMap();
    const map2 = store.getViewsMap();
    const rec1 = store.getViewsRecord();
    const rec2 = store.getViewsRecord();
    const theme1 = store.getActiveTheme();
    const theme2 = store.getActiveTheme();
    const locale1 = store.getLocaleStrings();
    const locale2 = store.getLocaleStrings();

    expect(map2).toBe(map1);
    expect(rec2).toBe(rec1);
    expect(theme2).toBe(theme1);
    expect(locale2).toBe(locale1);

    // Invalidates views cache on updateView / registerView
    store.controller.updateView('v1', { title: 'Updated V1' });
    const map3 = store.getViewsMap();
    expect(map3).not.toBe(map1);
    expect(map3.get('v1')?.title).toBe('Updated V1');

    store.controller.registerView({ id: 'v3', title: 'Dynamic V3' });
    const map4 = store.getViewsMap();
    expect(map4).not.toBe(map3);
    expect(map4.get('v3')?.title).toBe('Dynamic V3');

    // Invalidates theme & locale caches on change
    store.controller.setTheme('light');
    expect(store.getActiveTheme()).not.toBe(theme1);
    store.controller.setLocale('ko');
    expect(store.getLocaleStrings()).not.toBe(locale1);
  });

  it('recalls popout and floating views into contents even when an EdgeBar group is focused', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'editor', title: 'Editor' },
        { id: 'inspector', title: 'Inspector' },
      ],
      layout: {
        contents: ['editor'],
        rightTopEdgeBar: { children: ['inspector'], size: 280 },
      },
    });

    // Pop out editor, then focus the right EdgeBar group
    store.popoutView('editor');
    store.controller.openView('inspector');
    expect(store.layoutState.activeGroupId).toBe('group-right-top');

    // Dock back to main window without explicit targetGroupId -> must return to contents, not EdgeBar
    store.redockPopoutGroup('editor');
    const afterPopout = store.layoutState;
    expect(afterPopout.activeGroupId).not.toBe('group-right-top');
    const popoutHost = findGroupWithView(afterPopout.rootGrid, 'editor');
    expect(popoutHost).toBeTruthy();
    expect(popoutHost?.edgeBar).toBeFalsy();
    expect(popoutHost?.id).not.toBe('group-right-top');

    // Same guarantee for floating window redock when EdgeBar is focused
    store.floatView('editor');
    const floatId = store.layoutState.floatingGroups?.[0]?.id;
    expect(floatId).toBeTruthy();
    store.controller.openView('inspector');
    expect(store.layoutState.activeGroupId).toBe('group-right-top');
    store.redockFloatingGroup(floatId!);
    expect(store.layoutState.activeGroupId).not.toBe('group-right-top');
    const floatHost = findGroupWithView(store.layoutState.rootGrid, 'editor');
    expect(floatHost).toBeTruthy();
    expect(floatHost?.edgeBar).toBeFalsy();
    expect(floatHost?.id).not.toBe('group-right-top');
  });

  it('records originEdgeSlot when floating from an EdgeBar and redocks back to the same EdgeBar slot', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'editor', title: 'Editor', component: () => null },
        { id: 'inspector', title: 'Inspector', component: () => null },
      ],
      layout: {
        contents: ['editor'],
        rightTopEdgeBar: { children: ['inspector'], size: 280 },
      },
    });

    store.floatView('inspector');
    const floating = store.layoutState.floatingGroups?.[0];
    expect(floating).toBeTruthy();
    expect(floating?.originEdgeSlot).toBe('right-top');

    // Redock without explicit targetGroupId -> must return to originating right-top EdgeBar
    store.redockFloatingGroup(floating!.id);
    expect(store.layoutState.floatingGroups ?? []).toHaveLength(0);
    const restoredHost = findGroupWithView(
      store.layoutState.rootGrid,
      'inspector'
    );
    expect(restoredHost).toBeTruthy();
    expect(restoredHost?.edgeSlot).toBe('right-top');
    expect(restoredHost?.collapsed).toBeFalsy();
  });

  it('inherits docked group dimensions clamped to viewport bounds when floating without explicit rect', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'editor', title: 'Editor', component: () => null },
        { id: 'inspector', title: 'Inspector', component: () => null },
      ],
      layout: {
        contents: ['editor'],
        rightTopEdgeBar: { children: ['inspector'], size: 280 },
      },
    });
    store.setContainerSize(1200, 700);
    const dockedEdgeRect = store.solveGeometry().groupRects['group-right-top'];
    expect(dockedEdgeRect).toBeTruthy();

    // Floating an EdgeBar inherits its docked width and clamps height <= 80% of viewport
    store.floatView('inspector');
    const edgeFloat = store.layoutState.floatingGroups?.find((fg) =>
      fg.views.includes('inspector')
    );
    expect(edgeFloat).toBeTruthy();
    expect(edgeFloat!.width).toBe(Math.round(dockedEdgeRect.width));
    expect(edgeFloat!.height).toBeLessThanOrEqual(Math.round(700 * 0.8));

    // Floating a wide contents group clamps width <= 75% of viewport so background stays visible
    store.floatView('editor');
    const mainFloat = store.layoutState.floatingGroups?.find((fg) =>
      fg.views.includes('editor')
    );
    expect(mainFloat).toBeTruthy();
    expect(mainFloat!.width).toBeLessThanOrEqual(Math.round(1200 * 0.75));
    expect(mainFloat!.height).toBeLessThanOrEqual(Math.round(700 * 0.8));
  });
});
