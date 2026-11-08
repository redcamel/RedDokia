import { describe, expect, it } from 'vitest';
import {
  compileLayoutSchema,
  extractGroupViewsForFloatingInTree,
  findAdjacentGroupId
} from '../treeOps';
import { solveLayoutGeometry, TAB_HEADER_HEIGHT } from '../geometrySolver';
import { hitTestDockTarget } from '../hitTester';
import { computeMagneticFloatingSnap } from '../../hooks/useFloatingWindowHandlers';
import type { RedDokiaFloatingGroup, RedDokiaLayoutSchema } from '../../types';

describe('Phase 5 Deep-Tech Features (SPEC 46 ~ SPEC 48)', () => {
  describe('SPEC 46: Fixed-Pixel (fixed: true) vs Proportional Hybrid Solver', () => {
    it('keeps fixed: true sidebar at constant pixel width across viewport resizes while flex center absorbs delta', () => {
      const schema: RedDokiaLayoutSchema = {
        type: 'split',
        id: 'root',
        orientation: 'horizontal',
        children: [
          {
            type: 'group',
            id: 'left-sidebar',
            size: 260,
            fixed: true,
            minSize: 180,
            maxSize: 420,
            views: ['explorer'],
            activeViewId: 'explorer'
          },
          {
            type: 'group',
            id: 'center-editor',
            size: 100,
            isCenterRootGroup: true,
            views: ['editor-1'],
            activeViewId: 'editor-1'
          },
          {
            type: 'group',
            id: 'right-inspector',
            size: 300,
            fixed: true,
            minSize: 200,
            maxSize: 500,
            views: ['inspector'],
            activeViewId: 'inspector'
          }
        ]
      };

      const root = compileLayoutSchema(schema);

      const geom1200 = solveLayoutGeometry(root, {
        top: 0,
        left: 0,
        width: 1200,
        height: 800
      });
      expect(geom1200.groupRects['left-sidebar'].width).toBe(260);
      expect(geom1200.groupRects['right-inspector'].width).toBe(300);
      expect(geom1200.groupRects['center-editor'].width).toBe(1200 - 260 - 300);

      // Resize viewport from 1200px to 1920px: fixed sidebars stay 260px and 300px!
      const geom1920 = solveLayoutGeometry(root, {
        top: 0,
        left: 0,
        width: 1920,
        height: 1080
      });
      expect(geom1920.groupRects['left-sidebar'].width).toBe(260);
      expect(geom1920.groupRects['right-inspector'].width).toBe(300);
      expect(geom1920.groupRects['center-editor'].width).toBe(1920 - 260 - 300);
    });
  });

  describe('SPEC 46: Group Tear-Off Float & Hit-Testing', () => {
    it('extracts all views and activeViewId from a non-center group and prunes it from the grid tree', () => {
      const schema: RedDokiaLayoutSchema = {
        type: 'split',
        id: 'root',
        orientation: 'horizontal',
        children: [
          {
            type: 'group',
            id: 'center-main',
            size: 60,
            isCenterRootGroup: true,
            views: ['v1'],
            activeViewId: 'v1'
          },
          {
            type: 'group',
            id: 'secondary-group',
            size: 40,
            views: ['v2', 'v3', 'v4'],
            activeViewId: 'v3'
          }
        ]
      };
      const root = compileLayoutSchema(schema);
      const extracted = extractGroupViewsForFloatingInTree(
        root,
        'secondary-group',
        () => compileLayoutSchema(schema)
      );

      expect(extracted.extractedViews).toEqual(['v2', 'v3', 'v4']);
      expect(extracted.extractedActiveViewId).toBe('v3');

      const geom = solveLayoutGeometry(extracted.rootGrid, {
        top: 0,
        left: 0,
        width: 1000,
        height: 600
      });
      expect(geom.groupRects['secondary-group']).toBeUndefined();
      expect(geom.groupRects['center-main'].width).toBe(1000);
    });

    it('detects tear-off-float hit when dragging an entire group with forceTearOffFloat or outside stage', () => {
      const schema: RedDokiaLayoutSchema = {
        type: 'split',
        id: 'root',
        orientation: 'horizontal',
        children: [
          {
            type: 'group',
            id: 'g1',
            size: 100,
            isCenterRootGroup: true,
            views: ['v1', 'v2'],
            activeViewId: 'v1'
          }
        ]
      };
      const root = compileLayoutSchema(schema);
      const geom = solveLayoutGeometry(root, {
        top: 0,
        left: 0,
        width: 1000,
        height: 600
      });

      const hitShift = hitTestDockTarget(
        400,
        300,
        1000,
        600,
        geom.groupRects,
        null,
        undefined,
        undefined,
        'g1',
        true,
        true
      );
      expect(hitShift.kind).toBe('tear-off-float');

      const hitOutside = hitTestDockTarget(
        -40,
        200,
        1000,
        600,
        geom.groupRects,
        null,
        undefined,
        undefined,
        'g1',
        true,
        false
      );
      expect(hitOutside.kind).toBe('tear-off-float');
    });
  });

  describe('SPEC 47: Floating Window Roll-up, Maximize & Magnetic Snap', () => {
    it('projects floating group view geometry accurately for collapsed (roll-up) and maximized states', () => {
      const root = compileLayoutSchema({
        type: 'split',
        id: 'root',
        orientation: 'horizontal',
        children: [
          {
            type: 'group',
            id: 'g1',
            size: 100,
            isCenterRootGroup: true,
            views: ['v1']
          }
        ]
      });

      const floatingCollapsed: RedDokiaFloatingGroup[] = [
        {
          id: 'float-1',
          top: 50,
          left: 60,
          width: 400,
          height: 300,
          views: ['v-float'],
          activeViewId: 'v-float',
          zOrder: 1,
          collapsed: true
        }
      ];

      const geomCollapsed = solveLayoutGeometry(
        root,
        { top: 0, left: 0, width: 1200, height: 800 },
        undefined,
        null,
        0,
        floatingCollapsed
      );
      expect(geomCollapsed.viewRects['v-float'].visible).toBe(false);
      expect(geomCollapsed.viewRects['v-float'].height).toBe(0);

      const floatingMax: RedDokiaFloatingGroup[] = [
        {
          id: 'float-1',
          top: 50,
          left: 60,
          width: 400,
          height: 300,
          views: ['v-float'],
          activeViewId: 'v-float',
          zOrder: 1,
          maximized: true
        }
      ];

      const geomMax = solveLayoutGeometry(
        root,
        { top: 0, left: 0, width: 1200, height: 800 },
        undefined,
        null,
        0,
        floatingMax
      );
      expect(geomMax.viewRects['v-float'].visible).toBe(true);
      expect(geomMax.viewRects['v-float'].top).toBe(TAB_HEADER_HEIGHT);
      expect(geomMax.viewRects['v-float'].width).toBe(1200 - 2);
      expect(geomMax.viewRects['v-float'].height).toBe(
        800 - TAB_HEADER_HEIGHT - 1
      );
    });

    it('snaps floating window to stage edges and sibling floating windows within threshold', () => {
      const siblings: RedDokiaFloatingGroup[] = [
        {
          id: 'float-a',
          top: 100,
          left: 100,
          width: 300,
          height: 200,
          views: ['v1'],
          activeViewId: 'v1',
          zOrder: 1
        }
      ];

      // Near left stage edge (left = 6 -> snaps to 0)
      const snapStage = computeMagneticFloatingSnap(
        6,
        8,
        300,
        200,
        1200,
        800,
        siblings,
        'float-b',
        10
      );
      expect(snapStage.left).toBe(0);
      expect(snapStage.top).toBe(0);

      // Near right edge of float-a (float-a right is 400; rawLeft = 407 -> snaps to 400)
      const snapSibling = computeMagneticFloatingSnap(
        407,
        104,
        300,
        200,
        1200,
        800,
        siblings,
        'float-b',
        10
      );
      expect(snapSibling.left).toBe(400);
      expect(snapSibling.top).toBe(100);
    });
  });

  describe('SPEC 48: Directional Spatial Group Navigation (findAdjacentGroupId)', () => {
    it('locates nearest neighbor group in left, right, up, and down directions', () => {
      const schema: RedDokiaLayoutSchema = {
        type: 'split',
        id: 'root',
        orientation: 'horizontal',
        children: [
          {
            type: 'group',
            id: 'left-group',
            size: 25,
            views: ['v-left']
          },
          {
            type: 'split',
            id: 'center-col',
            orientation: 'vertical',
            size: 50,
            children: [
              {
                type: 'group',
                id: 'center-top',
                size: 70,
                isCenterRootGroup: true,
                views: ['v-top']
              },
              {
                type: 'group',
                id: 'center-bottom',
                size: 30,
                views: ['v-bottom']
              }
            ]
          },
          {
            type: 'group',
            id: 'right-group',
            size: 25,
            views: ['v-right']
          }
        ]
      };

      const root = compileLayoutSchema(schema);
      const geom = solveLayoutGeometry(root, {
        top: 0,
        left: 0,
        width: 1200,
        height: 800
      });

      expect(findAdjacentGroupId(geom.groupRects, 'center-top', 'left')).toBe(
        'left-group'
      );
      expect(findAdjacentGroupId(geom.groupRects, 'center-top', 'right')).toBe(
        'right-group'
      );
      expect(findAdjacentGroupId(geom.groupRects, 'center-top', 'down')).toBe(
        'center-bottom'
      );
      expect(findAdjacentGroupId(geom.groupRects, 'center-bottom', 'up')).toBe(
        'center-top'
      );
      expect(findAdjacentGroupId(geom.groupRects, 'left-group', 'left')).toBeNull();
    });
  });
});
