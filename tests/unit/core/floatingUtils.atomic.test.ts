import { describe, expect, it } from 'vitest';
import {
  normalizeFloatingZOrders,
  removeViewFromFloatingGroups,
  removeViewFromPopoutWindows,
} from '../../../src/core/interactions/floatingUtils';
import type { RedDokiaFloatingGroup, RedDokiaPopoutWindow } from '../../../src/core/types';

function makeFloatingGroup(
  overrides: Partial<RedDokiaFloatingGroup> & { id: string; views: string[] }
): RedDokiaFloatingGroup {
  return {
    top: 40,
    left: 60,
    width: 400,
    height: 300,
    activeViewId: overrides.views[0] ?? null,
    zOrder: 1,
    ...overrides,
  };
}

describe('floatingUtils', () => {
  it('returns the exact same array reference when removeViewFromFloatingGroups finds no match', () => {
    const groups: RedDokiaFloatingGroup[] = [
      makeFloatingGroup({ id: 'fg-1', views: ['v1', 'v2'], zOrder: 1 }),
      makeFloatingGroup({ id: 'fg-2', views: ['v3'], zOrder: 2 }),
    ];

    const result = removeViewFromFloatingGroups(groups, 'non-existent');

    expect(result).toBe(groups);
  });

  it('removes the entire floating group when its only view is removed', () => {
    const groups: RedDokiaFloatingGroup[] = [
      makeFloatingGroup({ id: 'fg-1', views: ['v1'], zOrder: 1 }),
      makeFloatingGroup({ id: 'fg-2', views: ['v2'], zOrder: 2 }),
    ];

    const result = removeViewFromFloatingGroups(groups, 'v1');

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('fg-2');
    expect(result[0].views).toEqual(['v2']);
  });

  it('selects remaining[0] as activeViewId when the active view of a multi-tab floating group is removed', () => {
    const groups: RedDokiaFloatingGroup[] = [
      makeFloatingGroup({
        id: 'fg-1',
        views: ['v1', 'v2', 'v3'],
        activeViewId: 'v1',
        zOrder: 1,
      }),
    ];

    const result = removeViewFromFloatingGroups(groups, 'v1');

    expect(result).toHaveLength(1);
    expect(result[0].views).toEqual(['v2', 'v3']);
    expect(result[0].activeViewId).toBe('v2');
  });

  it('keeps existing activeViewId when an inactive view of a multi-tab floating group is removed', () => {
    const groups: RedDokiaFloatingGroup[] = [
      makeFloatingGroup({
        id: 'fg-1',
        views: ['v1', 'v2', 'v3'],
        activeViewId: 'v2',
        zOrder: 1,
      }),
    ];

    const result = removeViewFromFloatingGroups(groups, 'v3');

    expect(result).toHaveLength(1);
    expect(result[0].views).toEqual(['v1', 'v2']);
    expect(result[0].activeViewId).toBe('v2');
  });

  it('promotes the target floating group to zOrder = N while compacting others to 1..N-1', () => {
    const groups: RedDokiaFloatingGroup[] = [
      makeFloatingGroup({ id: 'fg-a', views: ['v1'], zOrder: 10 }),
      makeFloatingGroup({ id: 'fg-b', views: ['v2'], zOrder: 50 }),
      makeFloatingGroup({ id: 'fg-c', views: ['v3'], zOrder: 30 }),
    ];

    const result = normalizeFloatingZOrders(groups, 'fg-a');

    expect(result.map((g) => ({ id: g.id, zOrder: g.zOrder }))).toEqual([
      { id: 'fg-a', zOrder: 3 },
      { id: 'fg-b', zOrder: 2 },
      { id: 'fg-c', zOrder: 1 },
    ]);
  });

  it('selects MRU tab as next viewId when active tab is removed from a multi-tab popout record', () => {
    const popouts: RedDokiaPopoutWindow[] = [
      {
        id: 'pop-1',
        viewId: 'v2',
        views: ['v1', 'v2', 'v3'],
        width: 720,
        height: 480,
      },
    ];

    const result = removeViewFromPopoutWindows(popouts, 'v2', ['v3', 'v1']);

    expect(result).toHaveLength(1);
    expect(result[0].views).toEqual(['v1', 'v3']);
    expect(result[0].viewId).toBe('v3');
  });
});
