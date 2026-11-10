import { describe, expect, it } from 'vitest';
import {
  createSolvedGeometryBuffer,
  solveLayoutGeometry,
  TAB_HEADER_HEIGHT
} from '../geometrySolver';
import { compileLayoutSchema } from '../treeOps';
import type { RedDokiaLayoutSchema } from '../../types';

describe('geometrySolver', () => {
  it('enforces minSize and maxSize across all active children including lastActiveIdx', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'split',
      orientation: 'horizontal',
      children: [
        {
          type: 'group',
          id: 'g-left',
          size: 100,
          views: ['v1'],
          minSize: 250
        },
        {
          type: 'group',
          id: 'g-center',
          size: 100,
          views: ['v2'],
          minSize: 300
        },
        {
          type: 'group',
          id: 'g-right',
          size: 800,
          views: ['v3'],
          minSize: 200,
          maxSize: 250
        }
      ]
    };

    const tree = compileLayoutSchema(schema);
    const out = createSolvedGeometryBuffer();
    const solved = solveLayoutGeometry(
      tree,
      { top: 0, left: 0, width: 1000, height: 600 },
      out,
      null,
      0
    );

    const gLeft = solved.groupRects['g-left'];
    const gCenter = solved.groupRects['g-center'];
    const gRight = solved.groupRects['g-right'];

    expect(gLeft.width).toBeGreaterThanOrEqual(250);
    expect(gCenter.width).toBeGreaterThanOrEqual(300);

    expect(gRight.width).toBeGreaterThanOrEqual(200);
    expect(gRight.width).toBeLessThanOrEqual(250);

    expect(gLeft.width + gCenter.width + gRight.width).toBe(1000);
  });

  it('reuses the output buffer in-place without reallocating root maps', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'split',
      orientation: 'horizontal',
      children: [
        { type: 'group', id: 'g1', views: ['v1'] },
        { type: 'group', id: 'g2', views: ['v2'] }
      ]
    };
    const tree = compileLayoutSchema(schema);
    const out = createSolvedGeometryBuffer();

    const first = solveLayoutGeometry(
      tree,
      { top: 0, left: 0, width: 800, height: 500 },
      out,
      null,
      4
    );
    const g1RectRef = first.groupRects['g1'];

    const second = solveLayoutGeometry(
      tree,
      { top: 0, left: 0, width: 1200, height: 700 },
      out,
      null,
      4
    );

    expect(second).toBe(out);
    expect(second.groupRects['g1']).toBe(g1RectRef);
    expect(second.viewRects['v1'].height).toBe(
      second.groupRects['g1'].height - TAB_HEADER_HEIGHT - 1
    );
  });

  it('detects 2D corner intersections when horizontal and vertical sashes cross', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'split',
      orientation: 'horizontal',
      children: [
        { type: 'group', id: 'g-left', views: ['v1'] },
        {
          type: 'split',
          orientation: 'vertical',
          children: [
            { type: 'group', id: 'g-top-right', views: ['v2'] },
            { type: 'group', id: 'g-bottom-right', views: ['v3'] }
          ]
        }
      ]
    };
    const tree = compileLayoutSchema(schema);
    const solved = solveLayoutGeometry(tree, {
      top: 0,
      left: 0,
      width: 1000,
      height: 800
    });

    expect(solved.sashes.length).toBe(2);
    expect(solved.intersections.length).toBe(1);
  });
});
