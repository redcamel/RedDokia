import React from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { RedDokiaWorkbench } from '../../components/RedDokiaWorkbench';
import { cloneLayoutTree, compileLayoutSchema } from '../treeOps';
import { solveLayoutGeometry, TAB_HEADER_HEIGHT } from '../geometrySolver';
import {
  isStructuralLayoutChange,
  isStructuralTreeChange
} from '../layoutHistory';
import {
  createDockHitTargetBuffer,
  hitTestDockTarget
} from '../hitTester';
import {
  createSerializedSnapshotJson,
  parseAndReconcileSnapshot
} from '../snapshotSerializer';
import { isValidViewIconValue, ViewIcon } from '../../components/ViewIcon';
import { normalizeFloatingZOrders } from '../../hooks/useFloatingWindowHandlers';
import type {
  GroupNode,
  RedDokiaFloatingGroup,
  RedDokiaLayoutSchema,
  RedDokiaLayoutState
} from '../../types';

const createPhase7TestTree = () => {
  const schema: RedDokiaLayoutSchema = {
    type: 'split',
    id: 'root',
    orientation: 'horizontal',
    children: [
      {
        type: 'group',
        id: 'grp_left',
        edgeSlot: 'left-top',
        size: 25,
        views: ['explorer', 'search'],
        activeViewId: 'explorer'
      },
      {
        type: 'group',
        id: 'grp_center',
        isCenterRootGroup: true,
        role: 'document',
        size: 75,
        views: ['editor_a', 'editor_b'],
        activeViewId: 'editor_a'
      }
    ]
  };
  return compileLayoutSchema(schema);
};

describe('Phase 7 Critical Architecture & Zero-Defect Audit Fixes (SPEC 56 ~ SPEC 59)', () => {
  describe('SPEC 56 (Bug #2): Grid Maximize + Floating Window Projection Coexistence', () => {
    it('projects floating window active views even when a grid group is maximized (Zen Mode)', () => {
      const root = createPhase7TestTree();
      const floatingGroups: RedDokiaFloatingGroup[] = [
        {
          id: 'float_1',
          top: 80,
          left: 120,
          width: 420,
          height: 300,
          views: ['inspector'],
          activeViewId: 'inspector',
          zOrder: 1
        }
      ];

      const solved = solveLayoutGeometry(
        root,
        { top: 0, left: 0, width: 1200, height: 800 },
        undefined,
        'grp_center',
        0,
        floatingGroups
      );

      // Maximized grid group view is visible and fills container
      expect(solved.viewRects['editor_a']).toBeDefined();
      expect(solved.viewRects['editor_a'].visible).toBe(true);
      expect(solved.viewRects['editor_a'].width).toBe(1200);

      // Floating window view MUST ALSO remain visible and projected!
      expect(solved.viewRects['inspector']).toBeDefined();
      expect(solved.viewRects['inspector'].visible).toBe(true);
      expect(solved.viewRects['inspector'].floating).toBe(true);
      expect(solved.viewRects['inspector'].top).toBe(80 + TAB_HEADER_HEIGHT);
      expect(solved.viewRects['inspector'].left).toBe(121);
      expect(solved.viewRects['inspector'].width).toBe(418);
    });
  });

  describe('SPEC 56 (Bug #6): Pure Structural Layout History Filtering', () => {
    it('ignores simple tab activation (activeViewId change) and floating zOrder focus promotion in Undo history', () => {
      const rootA = createPhase7TestTree();
      const rootB = cloneLayoutTree(rootA);
      (rootB.children[1] as GroupNode).activeViewId = 'editor_b';

      expect(isStructuralTreeChange(rootA, rootB)).toBe(false);

      const baseState: RedDokiaLayoutState = {
        wsTheme: 'midnight',
        edgeBars: { left: true, right: true, bottom: true },
        statusBarVisible: true,
        activeGroupId: 'grp_center',
        maximizedGroupId: null,
        rootGrid: rootA,
        floatingGroups: [
          {
            id: 'float_1',
            top: 50,
            left: 50,
            width: 320,
            height: 240,
            views: ['v1', 'v2'],
            activeViewId: 'v1',
            zOrder: 1
          }
        ]
      };

      const tabSwitchedState: RedDokiaLayoutState = {
        ...baseState,
        rootGrid: rootB,
        floatingGroups: [
          {
            ...baseState.floatingGroups![0],
            activeViewId: 'v2',
            zOrder: 2
          }
        ]
      };

      expect(isStructuralLayoutChange(baseState, tabSwitchedState)).toBe(false);

      // Actual structural change (e.g. rolling up a floating window or closing a tab) must be detected
      const rolledUpState: RedDokiaLayoutState = {
        ...baseState,
        floatingGroups: [
          {
            ...baseState.floatingGroups![0],
            collapsed: true
          }
        ]
      };
      expect(isStructuralLayoutChange(baseState, rolledUpState)).toBe(true);
    });
  });

  describe('SPEC 56 (Bug #7): Floating Roll-up & Maximize Effective Hit-Test Bounds', () => {
    it('passes through hit-testing below TAB_HEADER_HEIGHT when a floating window is rolled up (collapsed)', () => {
      const root = createPhase7TestTree();
      const floatingGroups: RedDokiaFloatingGroup[] = [
        {
          id: 'float_rolled',
          top: 100,
          left: 400,
          width: 400,
          height: 360,
          views: ['float_view'],
          activeViewId: 'float_view',
          zOrder: 1,
          collapsed: true
        }
      ];

      const solved = solveLayoutGeometry(
        root,
        { top: 0, left: 0, width: 1200, height: 800 },
        undefined,
        null,
        0,
        floatingGroups
      );
      const out = createDockHitTargetBuffer();

      // Pointer at (500, 220): inside uncollapsed 360px height, but BELOW rolled-up 36px header!
      const hitBelowHeader = hitTestDockTarget(
        500,
        220,
        1200,
        800,
        solved.groupRects,
        null,
        out,
        floatingGroups,
        'grp_left',
        false,
        false
      );
      expect(hitBelowHeader.kind).toBe('group-zone');
      expect(hitBelowHeader.groupId).toBe('grp_center');

      // Pointer at (500, 115): on the rolled-up floating window's 36px header bar
      const hitOnHeader = hitTestDockTarget(
        500,
        115,
        1200,
        800,
        solved.groupRects,
        null,
        out,
        floatingGroups,
        'grp_left',
        false,
        false
      );
      expect(hitOnHeader.kind).toBe('tab-bar');
      expect(hitOnHeader.groupId).toBe('float_rolled');
    });

    it('uses full container bounds when hit-testing a maximized floating window', () => {
      const root = createPhase7TestTree();
      const floatingGroups: RedDokiaFloatingGroup[] = [
        {
          id: 'float_max',
          top: 200,
          left: 300,
          width: 320,
          height: 220,
          views: ['float_view'],
          activeViewId: 'float_view',
          zOrder: 1,
          maximized: true
        }
      ];

      const solved = solveLayoutGeometry(
        root,
        { top: 0, left: 0, width: 1200, height: 800 },
        undefined,
        null,
        0,
        floatingGroups
      );
      const out = createDockHitTargetBuffer();

      // Pointer at (100, 500) is outside original (300, 200, 320, 220) rect, but inside maximized (0, 0, 1200, 800)
      const hit = hitTestDockTarget(
        100,
        500,
        1200,
        800,
        solved.groupRects,
        null,
        out,
        floatingGroups,
        'grp_left',
        false,
        false
      );
      expect(hit.kind).toBe('floating-group');
      expect(hit.groupId).toBe('float_max');
      expect(hit.previewRect.width).toBe(1200);
      expect(hit.previewRect.height).toBe(800);
    });
  });

  describe('SPEC 57 (Bug #3): Floating Window Z-Order Normalization (1..N)', () => {
    it('normalizes floating window zOrder values strictly into 1..N and returns same reference when already normalized', () => {
      const list: RedDokiaFloatingGroup[] = [
        {
          id: 'f1',
          top: 10,
          left: 10,
          width: 300,
          height: 200,
          views: ['v1'],
          activeViewId: 'v1',
          zOrder: 42
        },
        {
          id: 'f2',
          top: 30,
          left: 30,
          width: 300,
          height: 200,
          views: ['v2'],
          activeViewId: 'v2',
          zOrder: 99
        },
        {
          id: 'f3',
          top: 50,
          left: 50,
          width: 300,
          height: 200,
          views: ['v3'],
          activeViewId: 'v3',
          zOrder: 7
        }
      ];

      const promotedF1 = normalizeFloatingZOrders(list, 'f1')!;
      expect(promotedF1.find(f => f.id === 'f3')!.zOrder).toBe(1);
      expect(promotedF1.find(f => f.id === 'f2')!.zOrder).toBe(2);
      expect(promotedF1.find(f => f.id === 'f1')!.zOrder).toBe(3);

      // Promoting 'f1' again when it is already top (zOrder=3) and others are 1, 2 returns exact same reference
      const promotedAgain = normalizeFloatingZOrders(promotedF1, 'f1');
      expect(promotedAgain).toBe(promotedF1);
    });
  });

  describe('Runtime View Icon Serialization & Deserialized Empty Object `{}` Guard', () => {
    it('prevents invalid `{}` icon objects from being rendered as React children in ViewIcon and strips non-string icons during snapshot JSON roundtrip', () => {
      // 1. JSON-deserialized forwardRef icon becomes `{}` (object with keys {})
      const corruptedIcon = JSON.parse(
        JSON.stringify(React.forwardRef(() => null))
      );
      expect(corruptedIcon).toEqual({});
      expect(isValidViewIconValue(corruptedIcon)).toBe(false);

      // ViewIcon safely falls back to <Layout /> instead of returning <span>{{}}</span>
      const renderedFallback = ViewIcon({ name: corruptedIcon as any });
      expect(React.isValidElement(renderedFallback)).toBe(true);
      expect((renderedFallback as any).props.children).toBeUndefined();

      // 2. Snapshot serialization & reconciliation strips non-string / `{}` icons from runtimeViews
      const forwardRefIcon = React.forwardRef(() => null);
      const state: RedDokiaLayoutState = {
        version: '1',
        wsTheme: 'dark',
        edgeBars: { left: true, right: true, bottom: true },
        statusBarVisible: true,
        activeGroupId: 'grp_center',
        maximizedGroupId: null,
        rootGrid: createPhase7TestTree(),
        runtimeViews: {
          center_view_1: {
            title: 'Modified Title',
            icon: forwardRefIcon as any
          }
        }
      };

      const json = createSerializedSnapshotJson(state, '1');
      const parsedJson = JSON.parse(json);
      expect(parsedJson.runtimeViews.center_view_1.icon).toBeUndefined();

      // Even if a legacy localStorage entry already contains `"icon": {}`, parseAndReconcileSnapshot strips it
      const legacyCorruptedJson = JSON.stringify({
        ...parsedJson,
        runtimeViews: {
          center_view_1: {
            title: 'Legacy Stored View',
            icon: {}
          }
        }
      });

      const restored = parseAndReconcileSnapshot(legacyCorruptedJson, {
        storageVersion: '1',
        requireVersionMatch: true,
        baseViews: {
          left_view: { id: 'left_view', title: 'Left' },
          center_view_1: { id: 'center_view_1', title: 'Center 1', icon: 'Box' },
          center_view_2: { id: 'center_view_2', title: 'Center 2' },
          bottom_view: { id: 'bottom_view', title: 'Bottom' }
        },
        fallbackTreeFactory: createPhase7TestTree,
        defaultThemeId: 'dark',
        showStatusBar: true,
        defaultActiveGroupId: 'grp_center'
      });

      expect(restored).not.toBeNull();
      expect(restored!.runtimeViews?.center_view_1?.icon).toBeUndefined();

      // 3. Full RedDokiaWorkbench render with forwardRef icon and corrupted runtimeViews icon `{}` does not throw
      const ForwardRefIcon = React.forwardRef<SVGSVGElement, { className?: string }>(
        (props, ref) => React.createElement('svg', { ...props, ref })
      );
      const html = renderToString(
        React.createElement(RedDokiaWorkbench, {
          views: [
            {
              id: 'left_view',
              title: 'Left',
              icon: ForwardRefIcon,
              render: () => React.createElement('div', null, 'Left Content')
            },
            {
              id: 'center_view_1',
              title: 'Center 1',
              icon: {} as any,
              render: () => React.createElement('div', null, 'Center 1 Content')
            },
            {
              id: 'center_view_2',
              title: 'Center 2',
              render: () => React.createElement('div', null, 'Center 2 Content')
            },
            {
              id: 'bottom_view',
              title: 'Bottom',
              icon: {} as any,
              render: () => React.createElement('div', null, 'Bottom Content')
            }
          ],
          defaultLayout: {
            type: 'split',
            id: 'root',
            orientation: 'horizontal',
            children: [
              {
                type: 'group',
                id: 'grp_left',
                role: 'side',
                edgeSlot: 'left-top',
                size: 240,
                views: ['left_view']
              },
              {
                type: 'group',
                id: 'grp_center',
                role: 'document',
                flex: 1,
                views: ['center_view_1', 'center_view_2']
              },
              {
                type: 'group',
                id: 'grp_bottom',
                role: 'bottom',
                edgeSlot: 'bottom',
                size: 200,
                views: ['bottom_view']
              }
            ]
          }
        })
      );
      expect(html).toContain('Center 1 Content');
      expect(html).toContain('Bottom');
    });
  });
});
