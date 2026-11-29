import { describe, expect, it } from 'vitest';
import { solveLayoutGeometry } from '../../../src/core/geometrySolver';
import {
  applySashAxisDelta,
  prepareSashAxisSession
} from '../../../src/core/sashResizeSolver';
import { compileLayoutSchema } from '../../../src/core/treeOps';
import type { RedDokiaLayoutSchema } from '../../../src/core/types';

function setupRowSash(
  schema: RedDokiaLayoutSchema,
  containerWidth: number,
  sashIndex = 0
) {
  const tree = compileLayoutSchema(schema);
  const solved = solveLayoutGeometry(
    tree,
    { top: 0, left: 0, width: containerWidth, height: 600 },
    undefined,
    null,
    0
  );
  const sash = solved.sashes[sashIndex];
  const session = prepareSashAxisSession(tree, sash, solved.nodeRects);
  return { tree, solved, sash, session };
}

describe('sashResizeSolver (atomic)', () => {
  it('blocks sash movement completely when an adjacent sibling has equal minSize and maxSize', () => {
    const { tree, session } = setupRowSash(
      {
        type: 'row',
        children: [
          { id: 'g-fixed', size: 240, minSize: 240, maxSize: 240, fixed: true, children: ['v1'] },
          { id: 'g-flex', size: 760, minSize: 120, children: ['v2'] }
        ]
      },
      1000
    );

    if (session) {
      applySashAxisDelta(session, 100);
    }

    expect(tree.children[0].size).toBe(240);
    expect(tree.children[1].size).toBe(760);
  });

  it('clamps manual sash drag on a fixed: true panel within its minSize..maxSize bounds', () => {
    const { tree, session } = setupRowSash(
      {
        type: 'row',
        children: [
          { id: 'g-fixed', size: 220, minSize: 170, maxSize: 320, fixed: true, children: ['v1'] },
          { id: 'g-flex', size: 780, minSize: 200, children: ['v2'] }
        ]
      },
      1000
    );

    expect(session).not.toBeNull();
    applySashAxisDelta(session!, 250);

    expect(tree.children[0].size).toBe(320);
    expect(tree.children[1].size).toBe(680);
  });

  it('stops sash movement at immediate sibling minSize when no further siblings exist', () => {
    const { tree, session } = setupRowSash(
      {
        type: 'row',
        children: [
          { id: 'g1', size: 500, minSize: 200, children: ['v1'] },
          { id: 'g2', size: 500, minSize: 200, children: ['v2'] }
        ]
      },
      1000
    );

    expect(session).not.toBeNull();
    applySashAxisDelta(session!, 400);

    expect(tree.children[0].size).toBe(800);
    expect(tree.children[1].size).toBe(200);
  });

  it('pushes subsequent sibling after immediate sibling hits minSize (cascade push forward)', () => {
    const { tree, session } = setupRowSash(
      {
        type: 'row',
        children: [
          { id: 'g1', size: 300, minSize: 150, children: ['v1'] },
          { id: 'g2', size: 300, minSize: 250, children: ['v2'] },
          { id: 'g3', size: 400, minSize: 150, children: ['v3'] }
        ]
      },
      1000,
      0
    );

    expect(session).not.toBeNull();
    applySashAxisDelta(session!, 200);

    expect(tree.children[0].size).toBe(500);
    expect(tree.children[1].size).toBe(250);
    expect(tree.children[2].size).toBe(250);
  });

  it('pushes preceding sibling after immediate sibling hits minSize (cascade push backward)', () => {
    const { tree, session } = setupRowSash(
      {
        type: 'row',
        children: [
          { id: 'g1', size: 400, minSize: 150, children: ['v1'] },
          { id: 'g2', size: 300, minSize: 250, children: ['v2'] },
          { id: 'g3', size: 300, minSize: 150, children: ['v3'] }
        ]
      },
      1000,
      1
    );

    expect(session).not.toBeNull();
    applySashAxisDelta(session!, -200);

    expect(tree.children[0].size).toBe(250);
    expect(tree.children[1].size).toBe(250);
    expect(tree.children[2].size).toBe(500);
  });

  it('snaps a snap: true group to collapsed: true when dragged below half of its minSize', () => {
    const { tree, session } = setupRowSash(
      {
        type: 'row',
        children: [
          { id: 'g1', size: 500, minSize: 150, children: ['v1'] },
          { id: 'g2', size: 300, minSize: 200, snap: true, children: ['v2'] }
        ]
      },
      800
    );

    expect(session).not.toBeNull();
    // g2 shrink room = 100px; snap over-push threshold = 200 * 0.55 = 110px -> delta 220 triggers snap
    applySashAxisDelta(session!, 220);

    expect(tree.children[1].collapsed).toBe(true);
    expect(tree.children[0].size).toBe(800);
  });

  it('uncollapses a snapped group and restores minSize when dragged back past the snap threshold', () => {
    const { tree, session } = setupRowSash(
      {
        type: 'row',
        children: [
          { id: 'g1', size: 500, minSize: 150, children: ['v1'] },
          { id: 'g2', size: 300, minSize: 200, snap: true, children: ['v2'] }
        ]
      },
      800
    );

    expect(session).not.toBeNull();
    applySashAxisDelta(session!, 220);
    expect(tree.children[1].collapsed).toBe(true);

    // Drag back to delta 100 (at minSize boundary, below snap over-push threshold)
    applySashAxisDelta(session!, 100);

    expect(tree.children[1].collapsed).toBe(false);
    expect(tree.children[1].size).toBe(200);
    expect(tree.children[0].size).toBe(600);
  });

  it('does not snap a group below minSize when snap is false (default)', () => {
    const { tree, session } = setupRowSash(
      {
        type: 'row',
        children: [
          { id: 'g1', size: 500, minSize: 150, children: ['v1'] },
          { id: 'g2', size: 300, minSize: 200, snap: false, children: ['v2'] }
        ]
      },
      800
    );

    expect(session).not.toBeNull();
    applySashAxisDelta(session!, 260);

    expect(tree.children[1].collapsed).toBe(false);
    expect(tree.children[1].size).toBe(200);
    expect(tree.children[0].size).toBe(600);
  });
});
