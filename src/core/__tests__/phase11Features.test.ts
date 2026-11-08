import React from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { reconcilePopoutWindowsWithLayout } from '../../hooks/useFloatingAndPopoutActions';
import { compileLayoutSchema, openViewInDocumentGroupInTree } from '../treeOps';
import { LayoutHistoryManager } from '../layoutHistory';
import { WorkbenchStatusBar } from '../../components/WorkbenchStatusBar';
import { REDDOKIA_THEMES } from '../../themes';
import type {
  EdgeSlot,
  RedDokiaController,
  RedDokiaFloatingGroup,
  RedDokiaLayoutSchema,
  RedDokiaLayoutState,
  RedDokiaPopoutWindow
} from '../../types';

describe('Phase 11 (SPEC 67): Popout-Layout Reconciliation, Atomic Multi-Tab Dock-Back & Status Bar Badge', () => {
  it('reconciles popoutWindows against rootGrid and floatingGroups when Undo/Import/Preset restores views to main layout', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'row',
      children: [{ id: 'g_main', size: 1000, views: ['v_grid_1', 'v_restored'] }]
    };
    const rootGrid = compileLayoutSchema(schema);
    const floatingGroups: RedDokiaFloatingGroup[] = [
      {
        id: 'fg_1',
        top: 50,
        left: 50,
        width: 300,
        height: 200,
        views: ['v_float_restored'],
        activeViewId: 'v_float_restored',
        zOrder: 1
      }
    ];

    const popouts: RedDokiaPopoutWindow[] = [
      {
        id: 'pop-1',
        viewId: 'v_restored',
        views: ['v_restored', 'v_still_popped'],
        width: 600,
        height: 400
      },
      {
        id: 'pop-2',
        viewId: 'v_float_restored',
        views: ['v_float_restored'],
        width: 500,
        height: 360
      }
    ];

    const reconciled = reconcilePopoutWindowsWithLayout(
      popouts,
      rootGrid,
      floatingGroups,
      ['v_still_popped']
    );

    // 'pop-2' was completely restored to floatingGroups so it is removed;
    // 'pop-1' had 'v_restored' restored to rootGrid so only 'v_still_popped' remains in 'pop-1'
    expect(reconciled.length).toBe(1);
    expect(reconciled[0].id).toBe('pop-1');
    expect(reconciled[0].viewId).toBe('v_still_popped');
    expect(reconciled[0].views).toEqual(['v_still_popped']);

    // Calling reconcile again when no conflict exists returns the exact same array reference (Zero-Allocation no-op)
    const secondPass = reconcilePopoutWindowsWithLayout(
      reconciled,
      rootGrid,
      floatingGroups
    );
    expect(secondPass).toBe(reconciled);
  });

  it('records only 1 Undo step when docking back all tabs of a multi-tab popout window in a single atomic transaction', () => {
    const fallbackFactory = () =>
      compileLayoutSchema({
        type: 'row',
        children: [{ id: 'g_doc', size: 1000, centerStage: true, views: ['v1'] }]
      });

    const initialState: RedDokiaLayoutState = {
      version: '2',
      wsTheme: 'ws-islands',
      edgeBars: { left: true, right: true, bottom: true },
      statusBarVisible: true,
      activeGroupId: 'g_doc',
      maximizedGroupId: null,
      rootGrid: fallbackFactory()
    };

    const history = new LayoutHistoryManager(20);
    // Simulate atomic multi-tab dock-back of ['v2', 'v3', 'v4']
    history.push(initialState);

    let nextRoot = initialState.rootGrid;
    let lastActiveGroupId = initialState.activeGroupId;
    for (const vId of ['v2', 'v3', 'v4']) {
      const res = openViewInDocumentGroupInTree(
        nextRoot,
        vId,
        fallbackFactory,
        lastActiveGroupId
      );
      nextRoot = res.rootGrid;
      lastActiveGroupId = res.activeGroupId;
    }

    const afterDockBackState: RedDokiaLayoutState = {
      ...initialState,
      activeGroupId: lastActiveGroupId,
      rootGrid: nextRoot
    };

    // Single undo immediately restores initialState (with only 'v1') instead of 3 intermediate steps
    const undone = history.undo(afterDockBackState);
    expect(undone).not.toBeNull();
    expect(JSON.stringify(undone?.rootGrid)).toContain('v1');
    expect(JSON.stringify(undone?.rootGrid)).not.toContain('v2');
    expect(history.canUndo()).toBe(false);
  });

  it('displays (+N) multi-tab badge in WorkbenchStatusBar for multi-tab popout windows', () => {
    const html = renderToString(
      React.createElement(WorkbenchStatusBar, {
        showEdgeBars: true,
        bottomBarEnabled: true,
        edgeGroups: {
          leftCol: null,
          leftTop: null,
          leftBottom: null,
          rightCol: null,
          rightTop: null,
          rightBottom: null,
          bottom: null,
          leftVisible: false,
          rightVisible: false
        },
        edgeBucketDomRefs: {
          current: {
            'left-top': null,
            'left-bottom': null,
            'right-top': null,
            'right-bottom': null,
            bottom: null
          } as Record<EdgeSlot, HTMLElement | null>
        },
        views: {
          v1: { id: 'v1', title: 'Shader Editor' },
          v2: { id: 'v2', title: 'Uniform Inspector' },
          v3: { id: 'v3', title: 'Frame Profiler' }
        },
        popoutWindows: [
          {
            id: 'pop-multi-1',
            viewId: 'v1',
            views: ['v1', 'v2', 'v3'],
            width: 720,
            height: 520
          }
        ],
        activeGroupId: 'g_main',
        activeViewTitle: 'Main Scene',
        visibleGroupCount: 2,
        activeTheme: REDDOKIA_THEMES['ws-islands'],
        containerSize: { width: 1200, height: 800 },
        controller: {} as RedDokiaController,
        toggleEdgeSlot: () => {}
      })
    );

    expect(html).toContain('Shader Editor (+2)');
  });
});
