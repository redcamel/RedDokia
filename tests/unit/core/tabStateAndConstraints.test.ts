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
} from '../../../src/core/treeOps';
import { solveLayoutGeometry } from '../../../src/core/geometrySolver';
import {
  applySashAxisDelta,
  prepareSashAxisSession
} from '../../../src/core/sashResizeSolver';
import { hitTestDockTarget } from '../../../src/core/hitTester';
import { resolveRedDokiaLocale } from '../../../src/core/locales';
import { RedDokiaStore } from '../../../src/core/RedDokiaStore';
import { applyThemeCssVars } from '../../../src/core/dom/domUtils';
import type { RedDokiaViewSchema } from '../../../src/core/types';

describe('Phase 4 Roadmap Features', () => {
  describe('MRU Tab Focus History & Bulk Close Actions', () => {
    it('resolves next active tab using MRU stack when active tab is closed', () => {
      const root = compileLayoutSchema({
        type: 'row',
        children: [
          {
            id: 'group-contents-1',
            children: ['tab-a', 'tab-b', 'tab-c', 'tab-d'],
            activeViewId: 'tab-c'
          }
        ]
      });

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
            id: 'group-contents-1',
            children: ['tab-1', 'tab-2', 'tab-3', 'tab-4-pinned', 'tab-5'],
            activeViewId: 'tab-5'
          }
        ]
      });

      const protectedSet = new Set(['tab-4-pinned']);
      const nextRoot = closeViewsToRightInGroupInTree(
        root,
        'group-contents-1',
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
            id: 'group-contents-1',
            children: ['saved-1', 'dirty-2', 'saved-3', 'pinned-4'],
            activeViewId: 'saved-3'
          }
        ]
      });

      const keepSet = new Set(['dirty-2', 'pinned-4']);
      const nextRoot = closeSavedViewsInGroupInTree(
        root,
        'group-contents-1',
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
            id: 'group-contents-1',
            children: ['pinned-1', 'doc-2', 'doc-3'],
            activeViewId: 'doc-3'
          }
        ]
      });

      const protectedSet = new Set(['pinned-1']);
      const nextRoot = closeAllViewsInGroupInTree(
        root,
        'group-contents-1',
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

  describe('Axis-Aware Per-Panel & Per-View Min/Max Pixel Constraints', () => {
    it('evaluates axis-specific minWidth/maxWidth and active view minWidth/maxWidth in geometrySolver and sashResizeSolver', () => {
      const viewsMap: Record<string, RedDokiaViewSchema> = {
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
            children: ['inspector'],
            size: 500, // exceeds inspector maxWidth (380)
            minWidth: 220,
            maxWidth: 420,
            snap: false
          },
          {
            id: 'group-contents-1',
            children: ['editor'],
            size: 500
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
        viewsMap
      );

      expect(solved.groupRects['group-inspector'].width).toBe(380);
      expect(solved.groupRects['group-contents-1'].width).toBe(820);

      const sash = solved.sashes[0];
      const session = prepareSashAxisSession(
        root,
        sash,
        solved.nodeRects,
        viewsMap
      );
      expect(session).not.toBeNull();
      if (session) {
        applySashAxisDelta(session, -300); 
        expect(root.children[0].size).toBe(260);
        applySashAxisDelta(session, 300); 
        expect(root.children[0].size).toBe(380);
      }
    });
  });

  describe('First-Class Floating Window Tab Bar Reordering Hit-Test', () => {
    it('detects tab-bar insertion inside the source floating window header and blocks accidental background grid splits in its body', () => {
      const root = compileLayoutSchema({
        type: 'row',
        children: [
          {
            id: 'group-contents-1',
            children: ['editor-1']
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

  describe('Built-in i18n Locale Dictionary Resolution', () => {
    it('resolves ko, en, and ja locales and applies partial overrides', () => {
      const ko = resolveRedDokiaLocale('ko');
      expect(ko.closeTabsToRight).toContain('우측 탭 모두 닫기');

      const en = resolveRedDokiaLocale('en', {
        closeTabTooltip: 'Custom Close Tab'
      });
      expect(en.closeTabsToRight).toBe('Close to the Right');
      expect(en.closeTabTooltip).toBe('Custom Close Tab');

      const ja = resolveRedDokiaLocale('ja', {
        closeTabTooltip: 'カスタム閉じる'
      });
      expect(ja.closeTabsToRight).toContain('右側のタブをすべて閉じる');
      expect(ja.edgeHide).toBe('非表示');
      expect(ja.closeTabTooltip).toBe('カスタム閉じる');
    });

    it('resolves per-locale override maps and falls back to base strings for omitted locales', () => {
      const overrides = {
        ko: { closeTabTooltip: '탭 닫기 (Custom)' },
        en: { closeTabTooltip: 'Close Tab (Custom)' }
      };

      expect(resolveRedDokiaLocale('ko', overrides).closeTabTooltip).toBe(
        '탭 닫기 (Custom)'
      );
      expect(resolveRedDokiaLocale('en', overrides).closeTabTooltip).toBe(
        'Close Tab (Custom)'
      );
      expect(resolveRedDokiaLocale('ja', overrides).closeTabTooltip).toBe(
        'タブを閉じる'
      );
    });
  });

  describe('Custom Themes & Token Cascade (SPEC 204)', () => {
    it('applies base -> themeTokens -> themes[themeId] cascade and built-in dark/light overrides', () => {
      const store = new RedDokiaStore({
        views: [{ id: 'v1', title: 'View 1', component: () => null }],
        layout: { contents: ['v1'] },
        themeTokens: {
          islandRadius: '20px',
          fontSans: 'Inter, sans-serif'
        },
        themes: {
          dark: { accent: '#818cf8' },
          light: { accent: '#4f46e5' },
          ocean: {
            base: 'dark',
            islandRadius: '30px',
            accent: '#38bdf8',
            shellBg: '#07131f'
          },
          warmPaper: {
            base: 'light',
            shellBg: '#f5efe6',
            accent: '#b45309'
          }
        }
      });

      const darkTheme = store.getActiveTheme();
      expect(darkTheme.id).toBe('dark');
      expect(darkTheme.base).toBe('dark');
      expect(darkTheme.islandRadius).toBe('20px');
      expect(darkTheme.accent).toBe('#818cf8');

      store.controller.setTheme('light');
      const lightTheme = store.getActiveTheme();
      expect(lightTheme.id).toBe('light');
      expect(lightTheme.base).toBe('light');
      expect(lightTheme.islandRadius).toBe('20px');
      expect(lightTheme.accent).toBe('#4f46e5');

      store.controller.setTheme('ocean');
      const oceanTheme = store.getActiveTheme();
      expect(oceanTheme.id).toBe('ocean');
      expect(oceanTheme.base).toBe('dark');
      expect(oceanTheme.islandRadius).toBe('30px');
      expect(oceanTheme.fontSans).toBe('Inter, sans-serif');
      expect(oceanTheme.accent).toBe('#38bdf8');
      expect(oceanTheme.shellBg).toBe('#07131f');

      store.controller.setTheme('warmPaper');
      const paperTheme = store.getActiveTheme();
      expect(paperTheme.id).toBe('warmPaper');
      expect(paperTheme.base).toBe('light');
      expect(paperTheme.islandRadius).toBe('20px');
      expect(paperTheme.accent).toBe('#b45309');

      if (typeof document !== 'undefined') {
        const el = document.createElement('div');
        applyThemeCssVars(el, paperTheme);
        expect(el.getAttribute('data-reddokia-theme')).toBe('warmPaper');
        expect(el.getAttribute('data-reddokia-base-theme')).toBe('light');
        expect(el.style.getPropertyValue('--rd-accent')).toBe('#b45309');
        expect(el.style.getPropertyValue('--rd-island-radius')).toBe('20px');
      }
    });

    it('supports arbitrary custom locale codes (e.g. fr, zh-CN) via per-locale localeStrings with English fallback', () => {
      const store = new RedDokiaStore({
        views: [{ id: 'doc1', title: 'Doc 1' }],
        layout: { contents: ['doc1'] },
        locale: 'fr',
        localeStrings: {
          fr: {
            closeTab: 'Fermer',
            closeTabTooltip: 'Fermer l’onglet'
          },
          'zh-CN': {
            closeTab: '关闭',
            closeTabTooltip: '关闭标签页'
          }
        }
      });

      expect(store.controller.getLocale()).toBe('fr');
      expect(store.getLocaleStrings().closeTab).toBe('Fermer');
      expect(store.getLocaleStrings().closeTabTooltip).toBe('Fermer l’onglet');
      // Unspecified keys safely fall back to built-in English dictionary
      expect(store.getLocaleStrings().pinTab).toBe('Pin Tab');

      store.controller.setLocale('zh-CN');
      expect(store.controller.getLocale()).toBe('zh-CN');
      expect(store.getLocaleStrings().closeTab).toBe('关闭');
      expect(store.getLocaleStrings().closeTabTooltip).toBe('关闭标签页');
      expect(store.getLocaleStrings().pinTab).toBe('Pin Tab');

      // Built-in locales still work alongside custom locale maps
      store.controller.setLocale('ko');
      expect(store.getLocaleStrings().closeTabTooltip).toBe('탭 닫기');
    });

    it('forwards minWidth/maxWidth/minHeight/maxHeight and templateId when registerView is called with { open: true }', () => {
      const store = new RedDokiaStore({
        views: [{ id: 'doc1', title: 'Doc 1' }],
        layout: { contents: ['doc1'] }
      });

      store.controller.registerView(
        {
          id: 'dyn-panel',
          title: 'Dynamic Panel',
          minWidth: 240,
          maxWidth: 480,
          minHeight: 160,
          maxHeight: 600,
          params: { mode: 'edit' }
        },
        { open: true }
      );

      const patch = store.layoutState.runtimeViews?.['dyn-panel'];
      expect(patch?.minWidth).toBe(240);
      expect(patch?.maxWidth).toBe(480);
      expect(patch?.minHeight).toBe(160);
      expect(patch?.maxHeight).toBe(600);
      expect(patch?.params).toEqual({ mode: 'edit' });
    });
  });
});
