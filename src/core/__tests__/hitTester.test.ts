import { describe, expect, it } from 'vitest';
import {
  createDockHitTargetBuffer,
  hitTestDockTarget
} from '../hitTester';
import { solveLayoutGeometry } from '../geometrySolver';
import {
  compileLayoutSchema,
  dockViewToEdgeSlotInTree,
  scanEdgeGroups
} from '../treeOps';
import type { RedDokiaFloatingGroup, RedDokiaLayoutSchema } from '../types';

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
      false,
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
      false,
      false
    );
    expect(outsideHit.kind).toBe('tear-off-float');
    expect(outsideHit.previewRect.top).toBeGreaterThanOrEqual(12);
  });

  it('prioritizes Slide-Over Drawer (z-28) over underlying ContentsStage grid group (z-10)', () => {
    const drawerSchema: RedDokiaLayoutSchema = {
      contents: {
        id: 'group-editor-1',
        size: 800,
        children: ['editor']
      },
      rightTopEdgeBar: {
        id: 'group-right-drawer',
        size: 300,
        children: ['inspector']
      }
    };
    const drawerTree = compileLayoutSchema(drawerSchema);
    const drawerSolved = solveLayoutGeometry(
      drawerTree,
      { top: 0, left: 0, width: 1000, height: 600 },
      undefined,
      null,
      0,
      undefined,
      { 'right-top': true }
    );

    const out = createDockHitTargetBuffer();
    // 1. Normal document tab drag over the Slide-Over Drawer hits the drawer first (returning tear-off-float rather than docking into the underlying editor)
    const hitDocDrag = hitTestDockTarget(
      850,
      250,
      1000,
      600,
      drawerSolved.groupRects,
      null,
      out
    );
    expect(hitDocDrag.kind).toBe('tear-off-float');

    // 2. EdgeBar item drag over the Slide-Over Drawer targets the drawer's edge-slot ('right-top')
    const hitEdgeDrag = hitTestDockTarget(
      850,
      250,
      1000,
      600,
      drawerSolved.groupRects,
      null,
      out,
      undefined,
      'group-left-top',
      false,
      false,
      true
    );
    expect(hitEdgeDrag.kind).toBe('edge-slot');
    expect(hitEdgeDrag.edgeSlot).toBe('right-top');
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
});
