import type { RedDokiaCommandItem } from '../types';
import type { RedDokiaStore } from '../RedDokiaStore';

/**
 * Builds and filters the unified Command Palette command list for a `RedDokiaStore` instance.
 *
 * @ko `RedDokiaStore`의 내장 액션(뷰 열기, 패널 토글, 분할/균등화/최대화, Undo/Redo, 테마, 프리셋, JSON 내보내기, 레이아웃 초기화)과 사용자 정의 명령어를 결합 및 검색 필터링합니다.
 */
export function buildWorkbenchCommands(
  store: RedDokiaStore,
  onStartKeyboardResizeSash: () => void
): RedDokiaCommandItem[] {
  const { options, controller, commandQuery } = store;
  const { presets, commands } = options;
  const localeStrings = store.getLocaleStrings();
  const views = store.getNormalizedViewsList();
  const themes = store.getThemes();

  const builtIn: RedDokiaCommandItem[] = [
    ...views.map(({ id, title, icon }) => ({
      id: `open-view:${id}`,
      label: `${localeStrings.cmdOpenViewPrefix || '뷰 열기 / 이동:'} ${title}`,
      category: 'View',
      icon,
      action: () => controller.openView(id),
    })),
    {
      id: 'focus:mru-view',
      label:
        localeStrings.cmdQuickSwitcher ||
        '최근 사용 뷰 빠른 전환 (Quick Switcher)',
      category: 'Navigation',
      shortcut: 'Shift+Esc',
      icon: 'History',
      action: () => {
        store.quickSwitchOpen = true;
        store.quickSwitchIndex = store.mruViewIds.length > 1 ? 1 : 0;
        store.notify();
      },
    },
    {
      id: 'focus:adjacent-left',
      label: localeStrings.cmdFocusLeftGroup || '좌측 인접 그룹으로 포커스 이동',
      category: 'Navigation',
      shortcut: 'Alt+←',
      icon: 'Columns',
      action: () => controller.focusAdjacentGroup('left'),
    },
    {
      id: 'focus:adjacent-right',
      label: localeStrings.cmdFocusRightGroup || '우측 인접 그룹으로 포커스 이동',
      category: 'Navigation',
      shortcut: 'Alt+→',
      icon: 'Columns',
      action: () => controller.focusAdjacentGroup('right'),
    },
    {
      id: 'focus:adjacent-up',
      label: localeStrings.cmdFocusUpGroup || '상단 인접 그룹으로 포커스 이동',
      category: 'Navigation',
      shortcut: 'Alt+↑',
      icon: 'Rows',
      action: () => controller.focusAdjacentGroup('up'),
    },
    {
      id: 'focus:adjacent-down',
      label: localeStrings.cmdFocusDownGroup || '하단 인접 그룹으로 포커스 이동',
      category: 'Navigation',
      shortcut: 'Alt+↓',
      icon: 'Rows',
      action: () => controller.focusAdjacentGroup('down'),
    },
    {
      id: 'sash:keyboard-resize',
      label: localeStrings.sashResizeTooltip,
      category: 'Accessibility',
      icon: 'Sliders',
      action: () => onStartKeyboardResizeSash(),
    },
    {
      id: 'toggle:left',
      label:
        localeStrings.cmdToggleLeftSidebar || '좌측 사이드바 전체 열기 / 닫기',
      category: 'Layout',
      shortcut: 'Ctrl+B',
      icon: 'PanelLeft',
      action: () => store.toggleSidePanel('left'),
    },
    {
      id: 'toggle:bottom',
      label: localeStrings.cmdToggleBottomPanel || '하단 패널 열기 / 닫기',
      category: 'Layout',
      shortcut: 'Ctrl+J',
      icon: 'PanelBottom',
      action: () => store.toggleSidePanel('bottom'),
    },
    {
      id: 'toggle:right',
      label:
        localeStrings.cmdToggleRightSidebar || '우측 사이드바 전체 열기 / 닫기',
      category: 'Layout',
      icon: 'PanelRight',
      action: () => store.toggleSidePanel('right'),
    },
    {
      id: 'drawer:toggle-left-top',
      label:
        localeStrings.cmdToggleLeftDrawer ||
        '좌측 상단 슬롯: 슬라이드 오버 드로어 모드 전환',
      category: 'Layout',
      icon: 'Layers',
      action: () => store.toggleEdgeSlotDrawerMode('left-top'),
    },
    {
      id: 'drawer:toggle-right-top',
      label:
        localeStrings.cmdToggleRightDrawer ||
        '우측 상단 슬롯: 슬라이드 오버 드로어 모드 전환',
      category: 'Layout',
      icon: 'Layers',
      action: () => store.toggleEdgeSlotDrawerMode('right-top'),
    },
    {
      id: 'drawer:toggle-bottom-left',
      label:
        localeStrings.cmdToggleBottomDrawer ||
        '하단 슬롯: 슬라이드 오버 드로어 모드 전환',
      category: 'Layout',
      icon: 'Layers',
      action: () => store.toggleEdgeSlotDrawerMode('bottom-left'),
    },
    {
      id: 'split:horizontal',
      label: localeStrings.splitRight,
      category: 'Split',
      icon: 'Columns',
      action: () => controller.splitActiveGroup('horizontal'),
    },
    {
      id: 'split:vertical',
      label: localeStrings.splitDown,
      category: 'Split',
      icon: 'Rows',
      action: () => controller.splitActiveGroup('vertical'),
    },
    {
      id: 'float:active-view',
      label: localeStrings.floatWindow,
      category: 'Window',
      shortcut: 'Alt+F',
      icon: 'AppWindow',
      action: () => {
        const activeId = store.getActiveViewId();
        if (activeId) store.floatView(activeId);
      },
    },
    {
      id: 'float:active-group',
      label: localeStrings.floatGroupWindow || '현재 활성 그룹 전체 플로팅 분리',
      category: 'Window',
      icon: 'Layers',
      action: () => store.floatGroup(store.layoutState.activeGroupId),
    },
    {
      id: 'popout:active-view',
      label: localeStrings.popoutWindow,
      category: 'Window',
      icon: 'Globe',
      action: () => {
        const activeId = store.getActiveViewId();
        if (activeId) store.popoutView(activeId);
      },
    },
    {
      id: 'popout:active-group',
      label: localeStrings.popoutGroupWindow || '현재 활성 그룹 전체 새 창 분리',
      category: 'Window',
      icon: 'Globe',
      action: () => store.popoutGroup(store.layoutState.activeGroupId),
    },
    {
      id: 'group:toggle-lock',
      label:
        localeStrings.lockGroup || '현재 활성 그룹 잠금 / 잠금 해제',
      category: 'Layout',
      icon: 'Lock',
      action: () => controller.toggleGroupLock(),
    },
    {
      id: 'tab:close-others',
      label: localeStrings.closeOtherTabs,
      category: 'Tab',
      icon: 'X',
      action: () => {
        const activeId = store.getActiveViewId();
        if (activeId) {
          controller.closeOtherViews(store.layoutState.activeGroupId, activeId);
        }
      },
    },
    {
      id: 'tab:close-saved',
      label: localeStrings.closeSavedTabs,
      category: 'Tab',
      icon: 'CheckCircle2',
      action: () => controller.closeSavedViews(store.layoutState.activeGroupId),
    },
    {
      id: 'layout:maximize',
      label: localeStrings.maximizeRestoreGroup,
      category: 'Layout',
      shortcut: 'Alt+M',
      icon: 'Maximize2',
      action: () => store.toggleMaximizeGroup(),
    },
    {
      id: 'layout:equalize',
      label:
        localeStrings.cmdEqualizeSplits ||
        '분할 비율 균등화 (Equalize Splits)',
      category: 'Layout',
      icon: 'Sliders',
      action: () => store.equalizeMainGridSplits(),
    },
    {
      id: 'layout:undo',
      label: localeStrings.undoLayout,
      category: 'History',
      shortcut: 'Alt+Z',
      icon: 'Undo2',
      action: () => controller.undoLayout(),
    },
    {
      id: 'layout:redo',
      label: localeStrings.redoLayout,
      category: 'History',
      shortcut: 'Alt+Y',
      icon: 'Redo2',
      action: () => controller.redoLayout(),
    },
    ...themes.map(({ id, label }) => ({
      id: `theme:${id}`,
      label: `${localeStrings.cmdThemePrefix || '테마 변경:'} ${label}`,
      category: 'Theme',
      icon: 'Palette',
      action: () => controller.setTheme(id),
    })),
    ...(presets || []).map(({ id, label, icon }) => ({
      id: `preset:${id}`,
      label: `${localeStrings.cmdPresetPrefix || '레이아웃 프리셋:'} ${label}`,
      category: 'Preset',
      icon: icon || 'Layout',
      action: () => store.applyPreset(id),
    })),
    {
      id: 'layout:export-json',
      label:
        localeStrings.cmdExportLayoutJson ||
        '레이아웃 JSON 클립보드 복사 (Export JSON)',
      category: 'Serialize',
      icon: 'Code2',
      action: () => {
        const json = controller.exportLayoutJson();
        if (typeof navigator !== 'undefined' && navigator.clipboard) {
          navigator.clipboard.writeText(json).catch(() => {});
        }
        store.triggerToast(
          localeStrings.toastLayoutJsonCopied ||
            '레이아웃 JSON이 클립보드에 복사되었습니다.'
        );
      },
    },
    {
      id: 'layout:reset',
      label: localeStrings.resetLayout,
      category: 'Layout',
      icon: 'RotateCcw',
      action: () => store.resetLayout(),
    },
    ...(commands || []),
  ];

  const q = commandQuery.trim().toLowerCase();
  if (!q) return builtIn;
  return builtIn.filter(
    ({ label, category, id }) =>
      label.toLowerCase().includes(q) ||
      (category && category.toLowerCase().includes(q)) ||
      id.toLowerCase().includes(q)
  );
}
