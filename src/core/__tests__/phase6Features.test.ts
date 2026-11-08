import { describe, expect, it } from 'vitest';
import {
  activateOrToggleEdgeViewInTree,
  compileLayoutSchema
} from '../treeOps';
import {
  prepareSashAxisSession,
  applySashAxisDelta
} from '../sashResizeController';
import { solveLayoutGeometry } from '../geometrySolver';
import { createSerializedSnapshotJson } from '../snapshotSerializer';
import { clampContextMenuPosition } from '../../components/TabContextMenu';
import type {
  GroupNode,
  RedDokiaLayoutSchema,
  RedDokiaLayoutState
} from '../../types';

const createTestIdeTree = () => {
  const schema: RedDokiaLayoutSchema = {
    type: 'split',
    id: 'root',
    orientation: 'horizontal',
    children: [
      {
        type: 'group',
        id: 'grp_left',
        edgeSlot: 'left-top',
        size: 20,
        minSize: 120,
        views: ['explorer', 'search', 'git'],
        activeViewId: 'explorer'
      },
      {
        type: 'group',
        id: 'grp_center_doc',
        isCenterRootGroup: true,
        role: 'document',
        size: 60,
        minSize: 200,
        views: ['welcome', 'editor'],
        activeViewId: 'welcome'
      },
      {
        type: 'group',
        id: 'grp_right',
        edgeSlot: 'right-top',
        size: 20,
        minSize: 120,
        views: ['inspector'],
        activeViewId: 'inspector'
      }
    ]
  };
  return compileLayoutSchema(schema);
};

describe('Phase 6 Ultra-Deep Ergonomics & Precision (SPEC 51 ~ SPEC 54)', () => {
  describe('SPEC 51: EdgeBar Smart Tab Switch vs Toggle Collapse (activateOrToggleEdgeViewInTree)', () => {
    it('switches activeViewId without collapsing when clicking an inactive view in an open Edge group', () => {
      const root = createTestIdeTree();
      const beforeGroup = root.children[0] as GroupNode;
      expect(beforeGroup.collapsed).toBeFalsy();
      expect(beforeGroup.activeViewId).toBe('explorer');

      const switchedTree = activateOrToggleEdgeViewInTree(
        root,
        'grp_left',
        'search'
      );
      const afterGroup = switchedTree.children[0] as GroupNode;
      expect(afterGroup.collapsed).toBe(false);
      expect(afterGroup.activeViewId).toBe('search');
    });

    it('collapses the Edge group when clicking the already-active view in an open Edge group', () => {
      const root = createTestIdeTree();
      const collapsedTree = activateOrToggleEdgeViewInTree(
        root,
        'grp_left',
        'explorer'
      );
      const afterGroup = collapsedTree.children[0] as GroupNode;
      expect(afterGroup.collapsed).toBe(true);
    });

    it('uncollapses the Edge group and activates the clicked view when the Edge group was collapsed', () => {
      const root = createTestIdeTree();
      const collapsedTree = activateOrToggleEdgeViewInTree(
        root,
        'grp_left',
        'explorer'
      );
      expect((collapsedTree.children[0] as GroupNode).collapsed).toBe(true);

      const reopenedTree = activateOrToggleEdgeViewInTree(
        collapsedTree,
        'grp_left',
        'git'
      );
      const reopenedGroup = reopenedTree.children[0] as GroupNode;
      expect(reopenedGroup.collapsed).toBe(false);
      expect(reopenedGroup.activeViewId).toBe('git');
    });
  });

  describe('SPEC 51: Sash Resize Collapsed Sibling Pixel-Scale Normalization', () => {
    it('normalizes collapsed sibling size and cachedSize to pixel scale during sash resize to prevent Pixel-Ratio Drift', () => {
      const tree = createTestIdeTree();
      // Collapse right group (size: 20, cachedSize: 20) while grp_left (20) and grp_center_doc (60) remain open
      const rightGroup = tree.children[2] as GroupNode;
      rightGroup.collapsed = true;
      rightGroup.size = 20;
      rightGroup.cachedSize = 20;

      // Solve initial geometry in a 1000x800 container
      // Active nodes: grp_left (ratio 20 -> 250px) and grp_center_doc (ratio 60 -> 750px), scaleFactor = 1000 / 80 = 12.5
      const solved = solveLayoutGeometry(
        tree,
        { top: 0, left: 0, width: 1000, height: 800 },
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

      // Drag sash between grp_left and grp_center_doc by +50px
      applySashAxisDelta(session!, 50);

      // With SPEC 51, rightGroup.size and cachedSize are normalized by scaleFactor (20 * 12.5 = 250)
      expect(rightGroup.size).toBeCloseTo(250, 1);
      expect(rightGroup.cachedSize).toBeCloseTo(250, 1);

      // Now uncollapse grp_right and solve geometry: it should occupy ~200px (250 / (300 + 700 + 250) * 1000 = 200px), not 120px minSize!
      rightGroup.collapsed = false;
      const uncollapsedSolved = solveLayoutGeometry(
        tree,
        { top: 0, left: 0, width: 1000, height: 800 },
        undefined,
        null,
        0
      );
      expect(uncollapsedSolved.groupRects['grp_right'].width).toBeCloseTo(
        200,
        0
      );
    });
  });

  describe('SPEC 52: Pop-out Window Snapshot Persistence', () => {
    it('merges active popoutViewIds back into serialized snapshot rootGrid so popout views are not lost on reload', () => {
      const root = createTestIdeTree();
      const docGroup = root.children[1] as GroupNode;
      // Simulate popping out 'welcome': removed from rootGrid while open in popoutWindows
      docGroup.views = docGroup.views.filter(v => v !== 'welcome');
      docGroup.activeViewId = docGroup.views[0] ?? null;

      const state: RedDokiaLayoutState = {
        wsTheme: 'ws-islands',
        edgeBars: { left: true, right: true, bottom: true },
        statusBarVisible: true,
        activeGroupId: 'grp_center_doc',
        maximizedGroupId: null,
        edgeDrawerSlots: {},
        rootGrid: root,
        floatingGroups: []
      };

      const json = createSerializedSnapshotJson(
        state,
        '1.0.0',
        ['welcome'],
        createTestIdeTree
      );
      const parsed = JSON.parse(json);
      const savedDocGroup = parsed.rootGrid.children.find(
        (c: GroupNode) => c.id === 'grp_center_doc'
      ) as GroupNode;
      expect(savedDocGroup.views).toContain('welcome');
    });
  });

  describe('SPEC 53: Context Menu Viewport Boundary Collision Clamping', () => {
    it('clamps context menu coordinates inside viewport bounds with safety margin', () => {
      // Menu of size 220x260 opened near bottom-right corner (1250, 750) in a 1280x800 viewport
      const clamped = clampContextMenuPosition(
        1250,
        750,
        220,
        260,
        1280,
        800,
        8
      );
      expect(clamped.x).toBe(1280 - 220 - 8);
      expect(clamped.y).toBe(800 - 260 - 8);

      // Menu opened well inside viewport remains unchanged
      const inside = clampContextMenuPosition(
        200,
        150,
        220,
        260,
        1280,
        800,
        8
      );
      expect(inside.x).toBe(200);
      expect(inside.y).toBe(150);
    });
  });
});
