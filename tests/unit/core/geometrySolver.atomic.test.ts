import { describe, expect, it } from 'vitest';
import { solveLayoutGeometry } from '../../../src/core/geometrySolver';
import { compileLayoutSchema } from '../../../src/core/treeOps';
import type { RedDokiaLayoutSchema, RedDokiaViewSchema } from '../../../src/core/types';

const noopComponent = () => null;

describe('geometrySolver (atomic)', () => {
  it('returns zero-rect geometry safely when container width or height is 0', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'row',
      children: [
        { id: 'g1', size: 500, children: ['v1'] },
        { id: 'g2', size: 500, children: ['v2'] }
      ]
    };
    const tree = compileLayoutSchema(schema);

    const zeroWidth = solveLayoutGeometry(tree, {
      top: 0,
      left: 0,
      width: 0,
      height: 600
    });
    expect(zeroWidth.groupRects['g1'].width).toBe(0);
    expect(zeroWidth.groupRects['g2'].width).toBe(0);
    expect(Number.isNaN(zeroWidth.groupRects['g1'].left)).toBe(false);

    const zeroHeight = solveLayoutGeometry(tree, {
      top: 0,
      left: 0,
      width: 800,
      height: 0
    });
    expect(zeroHeight.groupRects['g1'].height).toBe(0);
    expect(zeroHeight.groupRects['g2'].height).toBe(0);
    expect(zeroHeight.viewRects['v1'].height).toBe(0);
  });

  it('preserves exact pixel sum across 3 uneven row children without 1px rounding loss', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'row',
      children: [
        { id: 'g1', size: 100, minSize: 50, children: ['v1'] },
        { id: 'g2', size: 100, minSize: 50, children: ['v2'] },
        { id: 'g3', size: 100, minSize: 50, children: ['v3'] }
      ]
    };
    const tree = compileLayoutSchema(schema);

    const solved = solveLayoutGeometry(tree, {
      top: 0,
      left: 0,
      width: 1000,
      height: 600
    });

    const g1 = solved.groupRects['g1'];
    const g2 = solved.groupRects['g2'];
    const g3 = solved.groupRects['g3'];

    expect(g1.width + g2.width + g3.width).toBe(1000);
    expect(g1.left).toBe(0);
    expect(g2.left).toBe(g1.width);
    expect(g3.left).toBe(g1.width + g2.width);
  });

  it('allocates 0px to collapsed split children and distributes remaining space to active siblings', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'row',
      children: [
        { id: 'g1', size: 250, minSize: 100, children: ['v1'] },
        { id: 'g2', size: 300, minSize: 100, children: ['v2'] },
        { id: 'g3', size: 250, minSize: 100, children: ['v3'] }
      ]
    };
    const tree = compileLayoutSchema(schema);
    tree.children[1].collapsed = true;

    const solved = solveLayoutGeometry(tree, {
      top: 0,
      left: 0,
      width: 1000,
      height: 600
    });

    expect(solved.groupRects['g2'].width).toBe(0);
    expect(solved.groupRects['g2'].collapsed).toBe(true);
    expect(solved.groupRects['g1'].width).toBe(500);
    expect(solved.groupRects['g3'].width).toBe(500);
    expect(solved.sashes).toHaveLength(1);
    expect(solved.sashes[0].beforeId).toBe('g1');
    expect(solved.sashes[0].afterId).toBe('g3');
  });

  it('applies view-level minWidth from the active tab of a group along the horizontal axis', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'row',
      children: [
        { id: 'g1', size: 100, minSize: 100, children: ['v1'] },
        { id: 'g2', size: 900, minSize: 100, children: ['v2'] }
      ]
    };
    const tree = compileLayoutSchema(schema);
    const viewsMap: Record<string, RedDokiaViewSchema> = {
      v1: { id: 'v1', title: 'V1', component: noopComponent, minWidth: 320 },
      v2: { id: 'v2', title: 'V2', component: noopComponent }
    };

    const solved = solveLayoutGeometry(
      tree,
      { top: 0, left: 0, width: 1000, height: 600 },
      undefined,
      null,
      0,
      undefined,
      viewsMap
    );

    expect(solved.groupRects['g1'].width).toBe(320);
    expect(solved.groupRects['g2'].width).toBe(680);
  });

  it('applies view-level minHeight from the active tab of a group along the vertical axis', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'col',
      children: [
        { id: 'g1', size: 100, minSize: 100, children: ['v1'] },
        { id: 'g2', size: 900, minSize: 100, children: ['v2'] }
      ]
    };
    const tree = compileLayoutSchema(schema);
    const viewsMap: Record<string, RedDokiaViewSchema> = {
      v1: { id: 'v1', title: 'V1', component: noopComponent, minHeight: 280 },
      v2: { id: 'v2', title: 'V2', component: noopComponent }
    };

    const solved = solveLayoutGeometry(
      tree,
      { top: 0, left: 0, width: 800, height: 600 },
      undefined,
      null,
      0,
      undefined,
      viewsMap
    );

    expect(solved.groupRects['g1'].height).toBe(280);
    expect(solved.groupRects['g2'].height).toBe(320);
  });

  it('clamps a child to maxSize and redistributes excess pixels to unconstrained siblings', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'row',
      children: [
        { id: 'g1', size: 800, minSize: 100, maxSize: 200, children: ['v1'] },
        { id: 'g2', size: 100, minSize: 100, children: ['v2'] },
        { id: 'g3', size: 100, minSize: 100, children: ['v3'] }
      ]
    };
    const tree = compileLayoutSchema(schema);

    const solved = solveLayoutGeometry(tree, {
      top: 0,
      left: 0,
      width: 1000,
      height: 600
    });

    expect(solved.groupRects['g1'].width).toBe(200);
    expect(solved.groupRects['g2'].width).toBe(400);
    expect(solved.groupRects['g3'].width).toBe(400);
  });

  it('keeps fixed: true group at its exact pixel size when container expands', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'row',
      children: [
        { id: 'g-fixed', size: 260, minSize: 120, fixed: true, children: ['v1'] },
        { id: 'g-flex', size: 500, minSize: 120, children: ['v2'] }
      ]
    };
    const tree = compileLayoutSchema(schema);

    const initial = solveLayoutGeometry(tree, {
      top: 0,
      left: 0,
      width: 1000,
      height: 600
    });
    const expanded = solveLayoutGeometry(tree, {
      top: 0,
      left: 0,
      width: 1600,
      height: 600
    });

    expect(initial.groupRects['g-fixed'].width).toBe(260);
    expect(expanded.groupRects['g-fixed'].width).toBe(260);
    expect(expanded.groupRects['g-flex'].width).toBe(1340);
  });

  it('keeps fixed: true group at its exact pixel size when container shrinks until minSize floor', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'row',
      children: [
        { id: 'g-fixed', size: 260, minSize: 150, fixed: true, children: ['v1'] },
        { id: 'g-flex', size: 500, minSize: 200, children: ['v2'] }
      ]
    };
    const tree = compileLayoutSchema(schema);

    // Container 460px: flex sibling hits its 200px minSize floor while fixed keeps 260px
    const atFloor = solveLayoutGeometry(tree, {
      top: 0,
      left: 0,
      width: 460,
      height: 600
    });
    expect(atFloor.groupRects['g-fixed'].width).toBe(260);
    expect(atFloor.groupRects['g-flex'].width).toBe(200);

    // Container 400px: flex cannot shrink below 200px, so fixed yields down toward its 150px minSize
    const belowFloor = solveLayoutGeometry(tree, {
      top: 0,
      left: 0,
      width: 400,
      height: 600
    });
    expect(belowFloor.groupRects['g-flex'].width).toBe(200);
    expect(belowFloor.groupRects['g-fixed'].width).toBe(200);
  });
});
