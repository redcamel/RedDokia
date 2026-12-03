import { describe, expect, it } from 'vitest';
import { RedDokiaStore } from '../../../src/core/RedDokiaStore';
import type {
  RedDokiaEdgeSlot,
  RedDokiaGroupNode,
  RedDokiaLayoutNode,
  RedDokiaSplitNode,
  RedDokiaViewSchema,
} from '../../../src/core/types';

const VIEWS: RedDokiaViewSchema[] = [
  { id: 'explorer', title: 'Explorer', component: () => null },
  { id: 'outline', title: 'Outline', component: () => null },
  { id: 'editor', title: 'Editor', component: () => null },
  { id: 'inspector', title: 'Inspector', component: () => null },
];

function findEdgeGroup(
  node: RedDokiaLayoutNode,
  slot: RedDokiaEdgeSlot
): RedDokiaGroupNode | null {
  if (node.type === 'group') {
    return node.edgeSlot === slot ? node : null;
  }
  for (let i = 0; i < node.children.length; i++) {
    const found = findEdgeGroup(node.children[i], slot);
    if (found) return found;
  }
  return null;
}

function findParentSplitOfEdgeGroup(
  node: RedDokiaLayoutNode,
  slot: RedDokiaEdgeSlot
): RedDokiaSplitNode | null {
  if (node.type === 'group') return null;
  for (let i = 0; i < node.children.length; i++) {
    const ch = node.children[i];
    if (ch.type === 'group' && ch.edgeSlot === slot) return node;
    const nested = findParentSplitOfEdgeGroup(ch, slot);
    if (nested) return nested;
  }
  return null;
}

describe('EdgeBar Redock Constraints & Origin Slot Preservation', () => {
  it('preserves size and min/max constraints on floatView -> redockFloatingGroup', () => {
    const store = new RedDokiaStore({
      views: VIEWS,
      layout: {
        leftTopEdgeBar: {
          size: 320,
          minWidth: 260,
          maxWidth: 720,
          children: ['explorer'],
        },
        contents: ['editor'],
      },
    });

    store.floatView('explorer');
    const floatWin = store.layoutState.floatingGroups?.[0];
    expect(floatWin).toBeDefined();
    expect(floatWin?.originEdgeSlot).toBe('left-top');
    expect(floatWin?.originEdgeSize).toBe(320);
    expect(floatWin?.originEdgeConstraints?.minWidth).toBe(260);
    expect(floatWin?.originEdgeConstraints?.maxWidth).toBe(720);

    store.redockFloatingGroup(floatWin!.id);

    const restored = findEdgeGroup(store.layoutState.rootGrid, 'left-top');
    expect(restored).not.toBeNull();
    expect(restored?.views).toContain('explorer');
    expect(restored?.size).toBe(320);
    expect(restored?.constraints?.minWidth).toBe(260);
    expect(restored?.constraints?.maxWidth).toBe(720);
  });

  it('does not inject a hardcoded 520/560 maxSize cap when user did not configure maxWidth', () => {
    const store = new RedDokiaStore({
      views: VIEWS,
      layout: {
        leftTopEdgeBar: {
          size: 300,
          minWidth: 180,
          children: ['explorer'],
        },
        contents: ['editor'],
      },
    });

    store.floatView('explorer');
    const floatWin = store.layoutState.floatingGroups![0];
    store.redockFloatingGroup(floatWin.id);

    const restored = findEdgeGroup(store.layoutState.rootGrid, 'left-top');
    expect(restored).not.toBeNull();
    expect(restored?.constraints?.maxSize).toBeUndefined();
    expect(restored?.constraints?.maxWidth).toBeUndefined();
    expect(restored?.constraints?.minWidth).toBe(180);
  });

  it('returns EdgeBar-origin view to its originEdgeSlot on redockFloatingView(viewId)', () => {
    const store = new RedDokiaStore({
      views: VIEWS,
      layout: {
        rightTopEdgeBar: {
          size: 340,
          minWidth: 220,
          maxWidth: 800,
          children: ['inspector'],
        },
        contents: ['editor'],
      },
    });

    store.floatView('inspector');
    expect(store.layoutState.floatingGroups?.length).toBe(1);

    store.redockFloatingView('inspector');

    expect(store.layoutState.floatingGroups?.length).toBe(0);
    const restored = findEdgeGroup(store.layoutState.rootGrid, 'right-top');
    expect(restored).not.toBeNull();
    expect(restored?.views).toContain('inspector');
    expect(restored?.size).toBe(340);
    expect(restored?.constraints?.minWidth).toBe(220);
    expect(restored?.constraints?.maxWidth).toBe(800);
  });

  it('preserves EdgeBar size and constraints across popoutView -> redockPopoutView', () => {
    const store = new RedDokiaStore({
      views: VIEWS,
      layout: {
        leftTopEdgeBar: {
          size: 310,
          minWidth: 200,
          maxWidth: 750,
          children: ['explorer'],
        },
        contents: ['editor'],
      },
    });

    store.popoutView('explorer');
    expect(store.popoutWindows.length).toBe(1);
    expect(store.popoutWindows[0].originEdgeSlot).toBe('left-top');
    expect(store.popoutWindows[0].originEdgeSize).toBe(310);
    expect(store.popoutWindows[0].originEdgeConstraints?.maxWidth).toBe(750);

    store.redockPopoutView('explorer');

    expect(store.popoutWindows.length).toBe(0);
    const restored = findEdgeGroup(store.layoutState.rootGrid, 'left-top');
    expect(restored).not.toBeNull();
    expect(restored?.views).toContain('explorer');
    expect(restored?.size).toBe(310);
    expect(restored?.constraints?.minWidth).toBe(200);
    expect(restored?.constraints?.maxWidth).toBe(750);
  });

  it('does not force hardcoded 520/560 maxSize when moveViewToEdgeSlot wraps two EdgeBar slots', () => {
    const store = new RedDokiaStore({
      views: VIEWS,
      layout: {
        leftTopEdgeBar: {
          size: 320,
          minWidth: 200,
          maxWidth: 780,
          children: ['explorer', 'outline'],
        },
        contents: ['editor'],
      },
    });

    store.moveViewToEdgeSlot('outline', 'left-bottom');

    const bottomGroup = findEdgeGroup(store.layoutState.rootGrid, 'left-bottom');
    expect(bottomGroup).not.toBeNull();
    expect(bottomGroup?.views).toContain('outline');
    expect(bottomGroup?.constraints?.maxSize).toBeUndefined();

    const parentSplit = findParentSplitOfEdgeGroup(
      store.layoutState.rootGrid,
      'left-bottom'
    );
    expect(parentSplit).not.toBeNull();
    expect(parentSplit?.constraints?.maxSize).toBeUndefined();
    expect(parentSplit?.constraints?.maxWidth).toBe(780);
  });
});
