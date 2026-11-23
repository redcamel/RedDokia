import { describe, expect, it } from 'vitest';
import { RedDokiaStore } from '../RedDokiaStore';
import type { RedDokiaViewSchema } from '../types';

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
});
