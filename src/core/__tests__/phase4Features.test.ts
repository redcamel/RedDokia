import { describe, expect, it } from 'vitest';
import {
  closeAllViewsInGroupInTree,
  closeSavedViewsInGroupInTree,
  closeViewByIdInTree,
  closeViewsToRightInGroupInTree,
  compileLayoutSchema,
  getEffectiveMaxSize,
  getEffectiveMinSize,
  resolveNextActiveViewByMru
} from '../treeOps';
import { solveLayoutGeometry } from '../geometrySolver';
import {
  applySashAxisDelta,
  prepareSashAxisSession
} from '../sashResizeController';
import { hitTestDockTarget } from '../hitTester';
import { resolveRedDokiaLocale } from '../../locales';
import type { RedDokiaViewSpec } from '../../types';

describe('Phase 4 Roadmap Features (SPEC 41 ~ SPEC 44)', () => {
  describe('SPEC 41: MRU Tab Focus History & Bulk Close Actions', () => {
    it('resolves next active tab using MRU stack when active tab is closed', () => {
      const root = compileLayoutSchema({
        type: 'row',
        children: [
          {
            id: 'group-editor-1',
            views: ['tab-a', 'tab-b', 'tab-c', 'tab-d'],
            activeView: 'tab-c',
            centerStage: true
          }
        ]
      });

      // User previously focused tab-a before jumping to tab-c
      const mruStack = ['tab-c', 'tab-a', 'tab-b'];
      const nextRoot = closeViewByIdInTree(
        root,
        'tab-c',
        undefined,
        mruStack
      );

      const group = nextRoot.children[0];
      expect(group.type).toBe('group');
      if (group.type === 'group') {
        expect(group.views).toEqual(['tab-a', 'tab-b', 'tab-d']);
        expect(group.activeViewId).toBe('tab-a');
      }
    });

    it('falls back to adjacent index when MRU stack has no matching view', () => {
      expect(resolveNextActiveViewByMru(['tab-a', 'tab-b'], 1, ['tab-x'])).toBe(
        'tab-b'
      );
    });

    it('closes tabs to the right while preserving pinned/non-closable tabs', () => {
      const root = compileLayoutSchema({
        type: 'row',
        children: [
          {
            id: 'group-editor-1',
            views: ['tab-1', 'tab-2', 'tab-3', 'tab-4-pinned', 'tab-5'],
            activeView: 'tab-5',
            centerStage: true
          }
        ]
      });

      const protectedSet = new Set(['tab-4-pinned']);
      const nextRoot = closeViewsToRightInGroupInTree(
        root,
        'group-editor-1',
        'tab-2',
        undefined,
        protectedSet,
        ['tab-5', 'tab-1']
      );

      const group = nextRoot.children[0];
      expect(group.type).toBe('group');
      if (group.type === 'group') {
        expect(group.views).toEqual(['tab-1', 'tab-2', 'tab-4-pinned']);
        expect(group.activeViewId).toBe('tab-1');
      }
    });

    it('closes saved tabs while keeping dirty and pinned tabs', () => {
      const root = compileLayoutSchema({
        type: 'row',
        children: [
          {
            id: 'group-editor-1',
            views: ['saved-1', 'dirty-2', 'saved-3', 'pinned-4'],
            activeView: 'saved-3',
            centerStage: true
          }
        ]
      });

      const keepSet = new Set(['dirty-2', 'pinned-4']);
      const nextRoot = closeSavedViewsInGroupInTree(
        root,
        'group-editor-1',
        undefined,
        keepSet,
        ['saved-3', 'dirty-2']
      );

      const group = nextRoot.children[0];
      expect(group.type).toBe('group');
      if (group.type === 'group') {
        expect(group.views).toEqual(['dirty-2', 'pinned-4']);
        expect(group.activeViewId).toBe('dirty-2');
      }
    });

    it('closes all unprotected tabs in a group via closeAllViewsInGroupInTree', () => {
      const root = compileLayoutSchema({
        type: 'row',
        children: [
          {
            id: 'group-editor-1',
            views: ['pinned-1', 'doc-2', 'doc-3'],
            activeView: 'doc-3',
            centerStage: true
          }
        ]
      });

      const protectedSet = new Set(['pinned-1']);
      const nextRoot = closeAllViewsInGroupInTree(
        root,
        'group-editor-1',
        undefined,
        protectedSet
      );

      const group = nextRoot.children[0];
      expect(group.type).toBe('group');
      if (group.type === 'group') {
        expect(group.views).toEqual(['pinned-1']);
        expect(group.activeViewId).toBe('pinned-1');
      }
    });
  });

  describe('SPEC 42: Axis-Aware Per-Panel & Per-View Min/Max Pixel Constraints', () => {
    it('evaluates axis-specific minWidth/maxWidth and active view minWidth/maxWidth in geometrySolver and sashResizeController', () => {
      const viewsMap: Record<string, RedDokiaViewSpec> = {
        inspector: {
          id: 'inspector',
          title: 'Inspector',
          minWidth: 260,
          maxWidth: 380
        },
        editor: {
          id: 'editor',
          title: 'Editor',
          minWidth: 400
        }
      };

      const root = compileLayoutSchema({
        type: 'row',
        children: [
          {
            id: 'group-inspector',
            views: ['inspector'],
            size: 500, // exceeds inspector maxWidth (380)
            minWidth: 220,
            maxWidth: 420,
            snap: false
          },
          {
            id: 'group-editor-1',
            views: ['editor'],
            size: 500,
            centerStage: true
          }
        ]
      });

      const inspectorNode = root.children[0];
      expect(getEffectiveMinSize(inspectorNode, 'horizontal', viewsMap)).toBe(
        260
      );
      expect(getEffectiveMaxSize(inspectorNode, 'horizontal', viewsMap)).toBe(
        380
      );

      const solved = solveLayoutGeometry(
        root,
        { top: 0, left: 0, width: 1200, height: 800 },
        undefined,
        null,
        0,
        undefined,
        undefined,
        viewsMap
      );

      // Inspector should be clamped to its 380px maxWidth and Editor gets the remaining 820px!
      expect(solved.groupRects['group-inspector'].width).toBe(380);
      expect(solved.groupRects['group-editor-1'].width).toBe(820);

      // Sash resize should also respect minWidth (260) and maxWidth (380)
      const sash = solved.sashes[0];
      const session = prepareSashAxisSession(
        root,
        sash,
        solved.nodeRects,
        0,
        viewsMap
      );
      expect(session).not.toBeNull();
      if (session) {
        applySashAxisDelta(session, -300); // Try to shrink inspector below 260px
        expect(root.children[0].size).toBe(260);
        applySashAxisDelta(session, 300); // Try to grow inspector above 380px
        expect(root.children[0].size).toBe(380);
      }
    });
  });

  describe('SPEC 43: First-Class Floating Window Tab Bar Reordering Hit-Test', () => {
    it('detects tab-bar insertion inside the source floating window header and blocks accidental background grid splits in its body', () => {
      const root = compileLayoutSchema({
        type: 'row',
        children: [
          {
            id: 'group-editor-1',
            views: ['editor-1'],
            centerStage: true
          }
        ]
      });
      const solved = solveLayoutGeometry(root, {
        top: 0,
        left: 0,
        width: 1000,
        height: 700
      });

      const floatingGroups = [
        {
          id: 'float-1',
          top: 100,
          left: 200,
          width: 400,
          height: 300,
          views: ['float-tab-a', 'float-tab-b'],
          activeViewId: 'float-tab-a',
          zOrder: 1
        }
      ];

      // Dragging within the top tab bar (y = 118, which is <= 100 + 40) of sourceGroupId 'float-1'
      const headerHit = hitTestDockTarget(
        280,
        118,
        1000,
        700,
        solved.groupRects,
        null,
        undefined,
        floatingGroups,
        'float-1',
        false,
        false
      );
      expect(headerHit.kind).toBe('tab-bar');
      expect(headerHit.groupId).toBe('float-1');
      expect(headerHit.tabInsertIndex).not.toBeNull();

      // Dragging within the body (y = 220) of sourceGroupId 'float-1' should NOT hit underlying group-editor-1
      const bodyHit = hitTestDockTarget(
        280,
        220,
        1000,
        700,
        solved.groupRects,
        null,
        undefined,
        floatingGroups,
        'float-1',
        false,
        false
      );
      expect(bodyHit.kind).toBe('none');
    });
  });

  describe('SPEC 44: Built-in i18n Locale Dictionary Resolution', () => {
    it('resolves ko and en locales and applies partial overrides', () => {
      const ko = resolveRedDokiaLocale('ko');
      expect(ko.closeTabsToRight).toContain('우측 탭 모두 닫기');

      const en = resolveRedDokiaLocale('en', {
        searchCommandPlaceholder: 'Quick Action...'
      });
      expect(en.closeTabsToRight).toBe('Close to the Right');
      expect(en.searchCommandPlaceholder).toBe('Quick Action...');
    });
  });
});
