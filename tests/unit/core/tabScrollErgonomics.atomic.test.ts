import { describe, expect, it, vi } from 'vitest';
import {
  applyTabDragEdgeAutoScroll,
  syncTabListScrollIndicators
} from '../../../src/core/tabScrollErgonomics';

interface MockTabListOptions {
  scrollLeft?: number;
  clientWidth?: number;
  scrollWidth?: number;
  rectLeft?: number;
  rectRight?: number;
}

function createMockTabListElement(options: MockTabListOptions = {}) {
  const attrs = new Map<string, string>();
  const left = options.rectLeft ?? 0;
  const clientWidth = options.clientWidth ?? 200;
  const right = options.rectRight ?? left + clientWidth;

  const mockEl = {
    scrollLeft: options.scrollLeft ?? 0,
    clientWidth,
    scrollWidth: options.scrollWidth ?? 500,
    getAttribute(name: string): string | null {
      return attrs.has(name) ? attrs.get(name)! : null;
    },
    setAttribute(name: string, value: string): void {
      attrs.set(name, String(value));
    },
    getBoundingClientRect(): DOMRect {
      return {
        left,
        right,
        top: 0,
        bottom: 40,
        width: right - left,
        height: 40,
        x: left,
        y: 0,
        toJSON: () => ({})
      } as DOMRect;
    }
  };

  return mockEl as unknown as HTMLElement;
}

describe('tabScrollErgonomics', () => {
  it('sets data-can-scroll-left="false" when scrollLeft is <= 2', () => {
    const el = createMockTabListElement({
      scrollLeft: 2,
      clientWidth: 200,
      scrollWidth: 500
    });

    syncTabListScrollIndicators(el);

    expect(el.getAttribute('data-can-scroll-left')).toBe('false');
  });

  it('sets data-can-scroll-left="true" when scrollLeft is > 2', () => {
    const el = createMockTabListElement({
      scrollLeft: 3,
      clientWidth: 200,
      scrollWidth: 500
    });

    syncTabListScrollIndicators(el);

    expect(el.getAttribute('data-can-scroll-left')).toBe('true');
  });

  it('sets data-can-scroll-right="true" when scrollLeft + clientWidth < scrollWidth - 2', () => {
    const el = createMockTabListElement({
      scrollLeft: 0,
      clientWidth: 200,
      scrollWidth: 203
    });

    syncTabListScrollIndicators(el);

    expect(el.getAttribute('data-can-scroll-right')).toBe('true');
  });

  it('sets data-can-scroll-right="false" when scrolled to the right end', () => {
    const el = createMockTabListElement({
      scrollLeft: 298,
      clientWidth: 200,
      scrollWidth: 500
    });

    syncTabListScrollIndicators(el);

    expect(el.getAttribute('data-can-scroll-right')).toBe('false');
  });

  it('does not call setAttribute when scroll boundary indicators have not changed', () => {
    const el = createMockTabListElement({
      scrollLeft: 50,
      clientWidth: 200,
      scrollWidth: 500
    });

    syncTabListScrollIndicators(el);
    const setAttrSpy = vi.spyOn(el, 'setAttribute');

    el.scrollLeft = 80;
    syncTabListScrollIndicators(el);

    expect(setAttrSpy).not.toHaveBeenCalled();
  });

  it('returns false from applyTabDragEdgeAutoScroll when tab bar does not overflow', () => {
    const el = createMockTabListElement({
      scrollLeft: 0,
      clientWidth: 300,
      scrollWidth: 300,
      rectLeft: 0,
      rectRight: 300
    });

    const changed = applyTabDragEdgeAutoScroll(el, 8);

    expect(changed).toBe(false);
    expect(el.scrollLeft).toBe(0);
  });

  it('decreases scrollLeft proportionally when pointer is within 36px of left edge', () => {
    const el = createMockTabListElement({
      scrollLeft: 100,
      clientWidth: 200,
      scrollWidth: 600,
      rectLeft: 100,
      rectRight: 300
    });

    // At rect.left (ratio = 1.0) -> step = ceil(10 * 1.0) = 10
    const movedAtEdge = applyTabDragEdgeAutoScroll(el, 100);
    expect(movedAtEdge).toBe(true);
    expect(el.scrollLeft).toBe(90);

    // Halfway into 36px edge zone (ratio = 0.5) -> step = ceil(10 * 0.5) = 5
    const movedMidEdge = applyTabDragEdgeAutoScroll(el, 118);
    expect(movedMidEdge).toBe(true);
    expect(el.scrollLeft).toBe(85);
  });

  it('increases scrollLeft proportionally when pointer is within 36px of right edge', () => {
    const el = createMockTabListElement({
      scrollLeft: 100,
      clientWidth: 200,
      scrollWidth: 600,
      rectLeft: 100,
      rectRight: 300
    });

    // Halfway into 36px right edge zone (ratio = 0.5) -> step = ceil(10 * 0.5) = 5
    const movedMidEdge = applyTabDragEdgeAutoScroll(el, 282);
    expect(movedMidEdge).toBe(true);
    expect(el.scrollLeft).toBe(105);

    // At rect.right (ratio = 1.0) -> step = ceil(10 * 1.0) = 10
    const movedAtEdge = applyTabDragEdgeAutoScroll(el, 300);
    expect(movedAtEdge).toBe(true);
    expect(el.scrollLeft).toBe(115);
  });
});
