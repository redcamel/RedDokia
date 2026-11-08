import { describe, expect, it } from 'vitest';
import {
  createDockHitTargetBuffer,
  hitTestDockTarget
} from '../hitTester';
import { solveLayoutGeometry } from '../geometrySolver';
import { compileLayoutSchema } from '../treeOps';
import type { RedDokiaFloatingGroup, RedDokiaLayoutSchema } from '../../types';

describe('hitTester (5-Zone, Root-Zone, Floating-Group, and Tab-Bar Hit Testing)', () => {
  const schema: RedDokiaLayoutSchema = {
    type: 'split',
    orientation: 'horizontal',
    children: [
      { type: 'group', id: 'g-left', views: ['v1'] },
      { type: 'group', id: 'g-right', views: ['v2'] }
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

  it('prioritizes floating-group by zOrder before underlying grid groups (SPEC 14)', () => {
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
    // Tab bar hit (top < 36)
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

    // Center zone hit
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

  it('returns tear-off-float when Alt snap-bypass is held or dragged outside stage (SPEC 36)', () => {
    const out = createDockHitTargetBuffer();

    // 1. Alt held (forceTearOffFloat = true) inside stage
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

    // 2. Dragged outside stage boundary (localY < 0, e.g. over TopBar)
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

  it('prioritizes Slide-Over Drawer (z-28) over underlying CenterStage grid group (z-10) (SPEC 37)', () => {
    const drawerSchema: RedDokiaLayoutSchema = {
      type: 'row',
      children: [
        {
          id: 'group-editor-1',
          centerStage: true,
          size: 800,
          views: ['editor']
        },
        {
          id: 'group-right-drawer',
          edgeSlot: 'right-top',
          size: 300,
          views: ['inspector']
        }
      ]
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

    // group-editor-1 spans [0..1000], while group-right-drawer overlays [700..1000] with drawer=true.
    // Even though group-editor-1 comes FIRST in groupRects iteration order,
    // a pointer at x=850 must hit group-right-drawer!
    const out = createDockHitTargetBuffer();
    const hit = hitTestDockTarget(
      850,
      250,
      1000,
      600,
      drawerSolved.groupRects,
      null,
      out
    );
    expect(hit.kind).toBe('group-zone');
    expect(hit.groupId).toBe('group-right-drawer');
  });
});
