import { describe, expect, it } from 'vitest';
import {
  compileLayoutSchema,
} from '../../../src/core/treeOps';
import {
  solveLayoutGeometry,
  TAB_HEADER_HEIGHT,
} from '../../../src/core/geometrySolver';
import { applyTabDragEdgeAutoScroll } from '../../../src/core/tabScrollErgonomics';
import {
  createSerializedSnapshotJson,
  parseAndReconcileSnapshot,
} from '../../../src/core/snapshotSerializer';
import { hitTestDockTarget } from '../../../src/core/hitTester';
import { prepareSashAxisSession } from '../../../src/core/sashResizeSolver';
import type { RedDokiaLayoutSchema, RedDokiaLayoutState } from '../../../src/core/types';

describe('Phase 9: Headerless Parity, Undo/Redo Group Options, Auto-Scroll, Multi-Tab Popout & Headless Core', () => {
  it('allocates full 100% height to the active view when a group has showHeader: false', () => {
    const schema: RedDokiaLayoutSchema = {
      leftTopEdgeBar: {
        id: 'grp_left',
        size: 260,
        showHeader: false,
        children: ['v_left']
      },
      contents: {
        id: 'grp_main',
        size: 740,
        children: ['v_main']
      }
    };

    const root = compileLayoutSchema(schema);

    const solved = solveLayoutGeometry(
      root,
      { top: 0, left: 0, width: 1000, height: 600 },
      undefined,
      null,
      0
    );

    expect(solved.groupRects.grp_left.collapsed).toBe(false);
    expect(solved.groupRects.grp_left.height).toBe(600);

    expect(solved.viewRects.v_left.top).toBe(0);
    expect(solved.viewRects.v_left.height).toBe(600);
    expect(solved.viewRects.v_left.visible).toBe(true);

    expect(solved.viewRects.v_main.top).toBe(TAB_HEADER_HEIGHT);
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

    const scrolledRight = applyTabDragEdgeAutoScroll(mockScrollEl, 290);
    expect(scrolledRight).toBe(true);
    expect(mockScrollEl.scrollLeft).toBeGreaterThan(50);
    expect(attrs['data-can-scroll-left']).toBe('true');

    const prevScroll = mockScrollEl.scrollLeft;
    const scrolledLeft = applyTabDragEdgeAutoScroll(mockScrollEl, 110);
    expect(scrolledLeft).toBe(true);
    expect(mockScrollEl.scrollLeft).toBeLessThan(prevScroll);
  });

  it('preserves all views from multi-tab popout windows during snapshot serialization and reconciliation', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'row',
      children: [{ id: 'g_main', size: 1000, children: ['v_main'] }]
    };
    const rootGrid = compileLayoutSchema(schema);
    const state: RedDokiaLayoutState = {
      themeId: 'dark',
      edgeBars: { left: true, right: true },
      activeGroupId: 'g_main',
      maximizedGroupId: null,
      rootGrid
    };

    const json = createSerializedSnapshotJson(state, '2', ['v_pop_1', 'v_pop_2'], () => rootGrid);

    const reconciled = parseAndReconcileSnapshot(json, {
      baseViews: {
        v_main: { id: 'v_main', title: 'Main' },
        v_pop_1: { id: 'v_pop_1', title: 'Pop 1' },
        v_pop_2: { id: 'v_pop_2', title: 'Pop 2' }
      },
      fallbackTreeFactory: () => rootGrid,
      defaultThemeId: 'dark',
      defaultActiveGroupId: 'g_main'
    });

    expect(reconciled).not.toBeNull();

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
  });
});
