import { describe, expect, it } from 'vitest';
import {
  applySashAxisDelta,
  prepareSashAxisSession
} from '../../../src/core/sashResizeSolver';
import { solveLayoutGeometry } from '../../../src/core/geometrySolver';
import { compileLayoutSchema } from '../../../src/core/treeOps';
import type { RedDokiaLayoutSchema } from '../../../src/core/types';

describe('sashResizeSolver (1D Cascade Push Sash Resize)', () => {
  it('propagates delta across multiple siblings via Cascade Push when a sibling hits minSize', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'row',
      children: [
        { id: 'g1', children: ['v1'], size: 300, minSize: 200 },
        { id: 'g2', children: ['v2'], size: 300, minSize: 250, snap: true },
        { id: 'g3', children: ['v3'], size: 400, minSize: 150 }
      ]
    };

    const tree = compileLayoutSchema(schema);
    const solved = solveLayoutGeometry(
      tree,
      { top: 0, left: 0, width: 1000, height: 600 },
      undefined,
      null,
      0
    );

    const firstSash = solved.sashes[0];
    expect(firstSash).toBeDefined();

    const session = prepareSashAxisSession(tree, firstSash, solved.nodeRects);
    expect(session).not.toBeNull();

    if (session) {
      applySashAxisDelta(session, 200);
      const after = solveLayoutGeometry(
        tree,
        { top: 0, left: 0, width: 1000, height: 600 },
        undefined,
        null,
        0
      );

      expect(after.groupRects['g1'].width).toBe(500);
      expect(after.groupRects['g2'].width).toBe(250);
      expect(after.groupRects['g3'].width).toBe(250);

      applySashAxisDelta(session, 450);
      expect(tree.children[1].collapsed).toBe(true);
    }
  });

  it('supports sequential horizontal and vertical 1D sash sessions cleanly', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'row',
      children: [
        { id: 'g-left', children: ['v1'], size: 400, minSize: 150 },
        {
          type: 'col',
          size: 600,
          children: [
            { id: 'g-top', children: ['v2'], size: 400, minSize: 120 },
            { id: 'g-bottom', children: ['v3'], size: 400, minSize: 120 }
          ]
        }
      ]
    };

    const tree = compileLayoutSchema(schema);
    const solved = solveLayoutGeometry(
      tree,
      { top: 0, left: 0, width: 1000, height: 800 },
      undefined,
      null,
      0
    );

    const horizSash = solved.sashes.find(s => s.orientation === 'horizontal')!;
    const vertSash = solved.sashes.find(s => s.orientation === 'vertical')!;
    expect(horizSash).toBeDefined();
    expect(vertSash).toBeDefined();

    const sessionX = prepareSashAxisSession(tree, horizSash, solved.nodeRects);
    expect(sessionX).not.toBeNull();
    applySashAxisDelta(sessionX!, 100);

    const midSolved = solveLayoutGeometry(
      tree,
      { top: 0, left: 0, width: 1000, height: 800 },
      undefined,
      null,
      0
    );
    const sessionY = prepareSashAxisSession(tree, vertSash, midSolved.nodeRects);
    expect(sessionY).not.toBeNull();
    applySashAxisDelta(sessionY!, -100);

    const after = solveLayoutGeometry(
      tree,
      { top: 0, left: 0, width: 1000, height: 800 },
      undefined,
      null,
      0
    );

    expect(after.groupRects['g-left'].width).toBe(500);
    expect(after.groupRects['g-top'].width).toBe(500);
    expect(after.groupRects['g-top'].height).toBe(300);
    expect(after.groupRects['g-bottom'].height).toBe(500);
  });
});
