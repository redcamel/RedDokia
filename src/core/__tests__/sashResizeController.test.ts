import { describe, expect, it } from 'vitest';
import {
  applySashAxisDelta,
  prepareSashAxisSession
} from '../sashResizeController';
import { solveLayoutGeometry } from '../geometrySolver';
import { compileLayoutSchema } from '../treeOps';
import type { RedDokiaLayoutSchema } from '../../types';

describe('sashResizeController (1D & 2D Cascade Push Sash Resize)', () => {
  it('propagates delta across multiple siblings via Cascade Push when a sibling hits minSize', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'split',
      orientation: 'horizontal',
      children: [
        { type: 'group', id: 'g1', views: ['v1'], size: 300, minSize: 200 },
        { type: 'group', id: 'g2', views: ['v2'], size: 300, minSize: 250 },
        { type: 'group', id: 'g3', views: ['v3'], size: 400, minSize: 150 }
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

    const session = prepareSashAxisSession(
      tree,
      firstSash,
      solved.nodeRects,
      0
    );
    expect(session).not.toBeNull();

    if (session) {
      // g1과 g2 사이 Sash를 우측으로 +200px 밀기 -> g2는 300px에서 250px(minSize)까지만 50px 줄고, 나머지 150px은 g3에서 흡수(Cascade Push)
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

      // 모든 후속 형제가 minSize에 도달한 후 추가로 강하게 밀면(+450px) g2가 Snap-to-Collapse 처리됨
      applySashAxisDelta(session, 450);
      expect(tree.children[1].collapsed).toBe(true);
    }
  });

  it('supports simultaneous 2D corner resize using independent axisSlot 0 and 1 without buffer collision', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'split',
      orientation: 'horizontal',
      children: [
        { type: 'group', id: 'g-left', views: ['v1'], size: 400, minSize: 150 },
        {
          type: 'split',
          orientation: 'vertical',
          size: 600,
          children: [
            { type: 'group', id: 'g-top', views: ['v2'], size: 400, minSize: 120 },
            { type: 'group', id: 'g-bottom', views: ['v3'], size: 400, minSize: 120 }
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

    expect(solved.intersections.length).toBe(1);
    const corner = solved.intersections[0];

    const sessionX = prepareSashAxisSession(
      tree,
      corner.horizSash,
      solved.nodeRects,
      0
    );
    const sessionY = prepareSashAxisSession(
      tree,
      corner.vertSash,
      solved.nodeRects,
      1
    );

    expect(sessionX).not.toBeNull();
    expect(sessionY).not.toBeNull();

    if (sessionX && sessionY) {
      applySashAxisDelta(sessionX, 100);
      applySashAxisDelta(sessionY, -100);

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
    }
  });
});
