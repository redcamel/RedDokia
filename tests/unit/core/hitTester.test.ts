import { describe, expect, it } from 'vitest';
import {
  createDockHitTargetBuffer,
  hitTestDockTarget
} from '../../../src/core/hitTester';
import { solveLayoutGeometry } from '../../../src/core/geometrySolver';
import {
  compileLayoutSchema,
  dockViewToEdgeSlotInTree,
  scanEdgeGroups
} from '../../../src/core/treeOps';
import type { RedDokiaFloatingGroup, RedDokiaLayoutSchema } from '../../../src/core/types';

describe('hitTester (5-Zone, Root-Zone, Floating-Group, and Tab-Bar Hit Testing)', () => {
  const schema: RedDokiaLayoutSchema = {
    type: 'row',
    children: [
      { id: 'g-left', children: ['v1'] },
      { id: 'g-right', children: ['v2'] }
    ]
  };
  const tree = compileLayoutSchema(schema);
  const solved = solveLayoutGeometry(tree, {
    top: 0,
    left: 0,
    width: 1000,
    height: 600
  });

  it('prioritizes edge-slot over all other targets', () => {
    const out = createDockHitTargetBuffer();
    const hit = hitTestDockTarget(
      10,
      10,
      1000,
      600,
      solved.groupRects,
      'left-top',
      out
    );
    expect(hit.kind).toBe('edge-slot');
    expect(hit.edgeSlot).toBe('left-top');
  });

  it('detects root-zone within 14px of container outer boundary', () => {
    const out = createDockHitTargetBuffer();
    const hit = hitTestDockTarget(
      5,
      300,
      1000,
      600,
      solved.groupRects,
      null,
      out
    );
    expect(hit.kind).toBe('root-zone');
    expect(hit.zone).toBe('left');
  });

  it('prioritizes floating-group by zOrder before underlying grid groups', () => {
    const out = createDockHitTargetBuffer();
    const floatingGroups: RedDokiaFloatingGroup[] = [
      {
        id: 'float-1',
        views: ['v-float-1'],
        activeViewId: 'v-float-1',
        top: 100,
        left: 100,
        width: 400,
        height: 300,
        zOrder: 1
      },
      {
        id: 'float-2',
        views: ['v-float-2'],
        activeViewId: 'v-float-2',
        top: 120,
        left: 120,
        width: 400,
        height: 300,
        zOrder: 5
      }
    ];

    const hit = hitTestDockTarget(
      200,
      200,
      1000,
      600,
      solved.groupRects,
      null,
      out,
      floatingGroups,
      'g-left',
      false
    );

    expect(hit.kind).toBe('floating-group');
    expect(hit.groupId).toBe('float-2');
    expect(hit.zone).toBe('center');
  });

  it('detects tab-bar insertion index and 5-zone group regions', () => {
    const out = createDockHitTargetBuffer();

    const tabHit = hitTestDockTarget(
      200,
      18,
      1000,
      600,
      solved.groupRects,
      null,
      out
    );
    expect(tabHit.kind).toBe('tab-bar');
    expect(tabHit.groupId).toBe('g-left');

    const centerHit = hitTestDockTarget(
      250,
      300,
      1000,
      600,
      solved.groupRects,
      null,
      out
    );
    expect(centerHit.kind).toBe('group-zone');
    expect(centerHit.groupId).toBe('g-left');
    expect(centerHit.zone).toBe('center');
  });

  it('returns tear-off-float when Alt snap-bypass is held or dragged outside stage', () => {
    const out = createDockHitTargetBuffer();

    const altHit = hitTestDockTarget(
      250,
      300,
      1000,
      600,
      solved.groupRects,
      null,
      out,
      undefined,
      'g-left',
      true
    );
    expect(altHit.kind).toBe('tear-off-float');
    expect(altHit.previewRect.width).toBeGreaterThanOrEqual(280);
    expect(altHit.previewRect.height).toBeGreaterThanOrEqual(220);

    const outsideHit = hitTestDockTarget(
      400,
      -20,
      1000,
      600,
      solved.groupRects,
      null,
      out,
      undefined,
      'g-left',
      false
    );
    expect(outsideHit.kind).toBe('tear-off-float');
    expect(outsideHit.previewRect.top).toBeGreaterThanOrEqual(12);
  });

  it('allows EdgeBar items to reorder and dock across EdgeBar slots while ignoring non-EdgeBar groups', () => {
    const edgeSchema: RedDokiaLayoutSchema = {
      leftTopEdgeBar: ['explorer', 'search', 'git'],
      rightTopEdgeBar: ['inspector'],
      contents: ['editor']
    };
    let edgeTree = compileLayoutSchema(edgeSchema);
    const edgeSolved = solveLayoutGeometry(edgeTree, {
      top: 0,
      left: 0,
      width: 1000,
      height: 600
    });
    const out = createDockHitTargetBuffer();

    // Dragging an EdgeBar item over the bottom of the left EdgeBar panel targets left-bottom
    const hitLeftBottomEdgeBar = hitTestDockTarget(
      100,
      550,
      1000,
      600,
      edgeSolved.groupRects,
      null,
      out,
      undefined,
      'group-left-top',
      false,
      true
    );
    expect(hitLeftBottomEdgeBar.kind).toBe('edge-slot');
    expect(hitLeftBottomEdgeBar.edgeSlot).toBe('left-bottom');

    // Dragging an EdgeBar item over the center document group returns none
    const hitCenterDoc = hitTestDockTarget(
      500,
      300,
      1000,
      600,
      edgeSolved.groupRects,
      null,
      out,
      undefined,
      'group-left-top',
      false,
      true
    );
    expect(hitCenterDoc.kind).toBe('none');

    // Reorder 'explorer' (idx 0) between 'search' (idx 1) and 'git' (idx 2) -> insertIndex = 2
    edgeTree = dockViewToEdgeSlotInTree(
      edgeTree,
      'explorer',
      'left-top',
      undefined,
      2
    ).rootGrid;
    const scannedAfterReorder = scanEdgeGroups(edgeTree);
    expect(scannedAfterReorder.leftTopEdgeBar?.views).toEqual([
      'search',
      'explorer',
      'git'
    ]);

    // Move 'git' to 'left-bottom'
    edgeTree = dockViewToEdgeSlotInTree(
      edgeTree,
      'git',
      'left-bottom'
    ).rootGrid;
    const scannedAfterSplit = scanEdgeGroups(edgeTree);
    expect(scannedAfterSplit.leftTopEdgeBar?.views).toEqual([
      'search',
      'explorer'
    ]);
    expect(scannedAfterSplit.leftBottomEdgeBar?.views).toEqual(['git']);
    expect(scannedAfterSplit.leftBottomEdgeBar?.edgeBar).toBe(true);
  });

  it('prevents normal document tabs from dropping into EdgeBar-origin floating windows', () => {
    const out = createDockHitTargetBuffer();
    const edgeFloating: RedDokiaFloatingGroup[] = [
      {
        id: 'float-edge-1',
        left: 200,
        top: 100,
        width: 320,
        height: 400,
        views: ['inspector'],
        activeViewId: 'inspector',
        zOrder: 10,
        originEdgeSlot: 'right-top',
      },
    ];

    // Dragging a normal tab over the EdgeBar-origin floating window header & body must not target it
    const headerHit = hitTestDockTarget(
      260,
      115,
      1000,
      600,
      solved.groupRects,
      null,
      out,
      edgeFloating,
      'g-left',
      false,
      false
    );
    expect(headerHit.groupId).not.toBe('float-edge-1');

    const bodyHit = hitTestDockTarget(
      320,
      260,
      1000,
      600,
      solved.groupRects,
      null,
      out,
      edgeFloating,
      'g-left',
      false,
      false
    );
    expect(bodyHit.groupId).not.toBe('float-edge-1');
  });
});
