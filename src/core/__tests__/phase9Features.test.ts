import { describe, expect, it } from 'vitest';
import {
  compileLayoutSchema,
  solveLayoutGeometry,
  TAB_HEADER_HEIGHT,
  isStructuralTreeChange,
  cloneLayoutTree,
  applyTabDragEdgeAutoScroll,
  createSerializedSnapshotJson,
  parseAndReconcileSnapshot,
  hitTestDockTarget,
  prepareSashAxisSession,
  LayoutHistoryManager
} from '../index';
import type { GroupNode, RedDokiaLayoutSchema, RedDokiaLayoutState } from '../../types';

describe('Phase 9 (SPEC 63): Drawer Headerless Parity, Undo/Redo Group Options, Auto-Scroll, Multi-Tab Popout & Headless Core', () => {
  it('allocates full 100% drawer height to the active view when a Slide-Over Drawer group has showHeader: false', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'row',
      children: [
        {
          id: 'grp_left_drawer',
          size: 260,
          edgeSlot: 'left-top',
          showHeader: false,
          views: ['v_drawer']
        },
        {
          id: 'grp_main',
          size: 740,
          centerStage: true,
          views: ['v_main']
        }
      ]
    };

    const root = compileLayoutSchema(schema);

    const solved = solveLayoutGeometry(
      root,
      { top: 0, left: 0, width: 1000, height: 600 },
      undefined,
      null,
      0,
      undefined,
      {
        'left-top': true
      }
    );

    expect(solved.groupRects.grp_left_drawer.drawer).toBe(true);
    expect(solved.groupRects.grp_left_drawer.collapsed).toBe(false);
    expect(solved.groupRects.grp_left_drawer.height).toBe(600);
    // Because showHeader: false, active view in drawer gets top = 0 and full 600px height (no 36px header offset)
    expect(solved.viewRects.v_drawer.top).toBe(0);
    expect(solved.viewRects.v_drawer.height).toBe(600);
    expect(solved.viewRects.v_drawer.visible).toBe(true);
    expect(solved.viewRects.v_drawer.drawer).toBe(true);

    // Main group still gets header offset
    expect(solved.viewRects.v_main.top).toBe(TAB_HEADER_HEIGHT);
  });

  it('detects showHeader and locked changes in isStructuralTreeChange for Undo/Redo history tracking', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'row',
      children: [
        { id: 'g1', size: 500, views: ['v1'] },
        { id: 'g2', size: 500, views: ['v2'] }
      ]
    };
    const treeA = compileLayoutSchema(schema);
    const treeB = cloneLayoutTree(treeA);

    expect(isStructuralTreeChange(treeA, treeB)).toBe(false);

    if (treeB.type === 'split') {
      const g1 = treeB.children[0] as GroupNode;
      g1.showHeader = false;
    }
    expect(isStructuralTreeChange(treeA, treeB)).toBe(true);

    const treeC = cloneLayoutTree(treeA);
    if (treeC.type === 'split') {
      const g2 = treeC.children[1] as GroupNode;
      g2.locked = true;
    }
    expect(isStructuralTreeChange(treeA, treeC)).toBe(true);
  });

  it('auto-scrolls overflowing tab header strip via applyTabDragEdgeAutoScroll when pointer is near left/right edge', () => {
    const attrs: Record<string, string> = {};
    const mockScrollEl = {
      scrollWidth: 600,
      clientWidth: 200,
      scrollLeft: 50,
      getAttribute: (name: string) => attrs[name] ?? null,
      setAttribute: (name: string, val: string) => {
        attrs[name] = val;
      },
      getBoundingClientRect: () => ({
        left: 100,
        right: 300,
        top: 0,
        bottom: 36,
        width: 200,
        height: 36,
        x: 100,
        y: 0,
        toJSON: () => ({})
      })
    } as unknown as HTMLElement;

    // Pointer at x=290 (within 36px of right edge 300) -> scrolls right
    const scrolledRight = applyTabDragEdgeAutoScroll(mockScrollEl, 290);
    expect(scrolledRight).toBe(true);
    expect(mockScrollEl.scrollLeft).toBeGreaterThan(50);
    expect(attrs['data-can-scroll-left']).toBe('true');

    // Pointer at x=110 (within 36px of left edge 100) -> scrolls left
    const prevScroll = mockScrollEl.scrollLeft;
    const scrolledLeft = applyTabDragEdgeAutoScroll(mockScrollEl, 110);
    expect(scrolledLeft).toBe(true);
    expect(mockScrollEl.scrollLeft).toBeLessThan(prevScroll);
  });

  it('preserves all views from multi-tab popout windows during snapshot serialization and reconciliation', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'row',
      children: [{ id: 'g_main', size: 1000, centerStage: true, views: ['v_main'] }]
    };
    const rootGrid = compileLayoutSchema(schema);
    const state: RedDokiaLayoutState = {
      version: '2',
      wsTheme: 'ws-islands',
      edgeBars: { left: true, right: true, bottom: true },
      statusBarVisible: true,
      activeGroupId: 'g_main',
      maximizedGroupId: null,
      rootGrid
    };

    // Suppose v_pop_1 and v_pop_2 were popped out together via popoutGroup()
    const json = createSerializedSnapshotJson(state, '2', ['v_pop_1', 'v_pop_2'], () => rootGrid);

    const reconciled = parseAndReconcileSnapshot(json, {
      storageVersion: '2',
      requireVersionMatch: true,
      baseViews: {
        v_main: { id: 'v_main', title: 'Main' },
        v_pop_1: { id: 'v_pop_1', title: 'Pop 1' },
        v_pop_2: { id: 'v_pop_2', title: 'Pop 2' }
      },
      fallbackTreeFactory: () => rootGrid,
      defaultThemeId: 'ws-islands',
      showStatusBar: true,
      defaultActiveGroupId: 'g_main'
    });

    expect(reconciled).not.toBeNull();
    // Both popped-out views should be safely recovered back into the layout tree upon reload
    const serializedAfterReload = JSON.stringify(reconciled?.rootGrid);
    expect(serializedAfterReload).toContain('v_main');
    expect(serializedAfterReload).toContain('v_pop_1');
    expect(serializedAfterReload).toContain('v_pop_2');
  });

  it('exposes framework-agnostic Headless Core APIs from src/core/index.ts', () => {
    expect(typeof solveLayoutGeometry).toBe('function');
    expect(typeof compileLayoutSchema).toBe('function');
    expect(typeof hitTestDockTarget).toBe('function');
    expect(typeof prepareSashAxisSession).toBe('function');
    expect(typeof LayoutHistoryManager).toBe('function');
  });
});
