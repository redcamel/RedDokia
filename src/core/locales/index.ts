import type { RedDokiaLocale, RedDokiaLocaleStrings } from '../types';

/**
 * Built-in Korean (`ko`) UI string dictionary for RedDokia.
 * @ko RedDokia 내장 한국어(`ko`) UI 문자열 사전입니다.
 */
export const REDDOKIA_LOCALE_KO: RedDokiaLocaleStrings = {
  // TopBar
  menuView: 'View',
  menuLayout: 'Layout',
  undoLayout: '레이아웃 실행 취소 (Undo)',
  redoLayout: '레이아웃 다시 실행 (Redo)',
  splitRight: '우측 분할 (Split Right)',
  splitDown: '하단 분할 (Split Down)',
  toggleZenMode: '그룹 최대화 토글 (Zen Mode)',
  resetLayout: '기본 레이아웃 초기화',
  searchCommandPlaceholder: '명령어 검색...',
  resetLayoutTooltip: '기본 레이아웃으로 초기화',
  undoTooltip: '레이아웃 실행 취소 (Alt+Z)',
  redoTooltip: '레이아웃 다시 실행 (Alt+Shift+Z)',

  // GridGroupView & Sash
  groupDragTooltip:
    '드래그하여 이 그룹 전체 이동 또는 다른 그룹과 위치 맞바꾸기 (Group Drag & Swap)',
  tabDragTooltip: '드래그하여 도킹/순서 변경 · 휠클릭 닫기 · 우클릭 메뉴',
  previewTabTooltip: '프리뷰 탭 (더블클릭하여 정규 탭으로 유지 · 우클릭 메뉴)',
  pinnedTooltip: '고정됨 (클릭하여 고정 해제)',
  dirtyClosableTooltip: '저장되지 않은 변경사항 (클릭하여 닫기)',
  dirtyTooltip: '저장되지 않은 변경사항',
  closeTabTooltip: '탭 닫기',
  overflowTabsTooltip: '열려 있는 전체 탭 목록 보기',
  splitRightHeaderTooltip: '우측으로 빠른 분할 (Split Right · Alt+클릭 시 하단 분할)',
  splitDownHeaderTooltip: '하단으로 빠른 분할 (Split Down)',
  floatViewHeaderTooltip: '활성 탭을 플로팅 창으로 분리 (Float)',
  maximizeGroupTooltip: '그룹 최대화 (Maximize Group)',
  restoreGroupTooltip: '그룹 크기 복원 (Restore Group)',
  collapsePanelTooltip: '패널 접기',
  drawerActiveTooltip:
    '현재 Slide-Over 드로어 모드 (클릭하여 그리드 고정 도킹으로 전환)',
  drawerInactiveTooltip:
    '현재 그리드 고정 도킹 모드 (클릭하여 Slide-Over 오버레이 드로어로 전환)',
  lockedGroupTooltip: '외부 탭 드롭 잠금 활성화됨 (Locked Group)',
  emptyCenterMessage:
    '모든 문서를 닫아도 중앙 컨텐츠 공간은 항상 유지됩니다',
  emptyCenterSubMessage:
    '탭을 이 영역으로 드래그하여 도킹하거나 상단 메뉴에서 새 뷰를 열어보세요.',
  drawerResizeTooltip: '드래그하여 Slide-Over 드로어 크기 조절 (120fps Direct-DOM)',
  sashResizeTooltip:
    '드래그 또는 포커스 후 방향키(←/→/↑/↓)로 크기 조절 · 더블클릭/Enter로 균등 분할',
  cornerSashResizeTooltip:
    '드래그하여 가로·세로 동시 리사이즈 (2D Corner) · 더블클릭하여 십자 균등 분할',

  // TabContextMenu
  keepOpenPreview: '정규 탭으로 유지 (Keep Open)',
  renameTab: '탭 이름 변경 (Rename Tab)',
  pinTab: '탭 고정 (Pin Tab)',
  unpinTab: '탭 고정 해제 (Unpin Tab)',
  closeTab: '탭 닫기 (Close)',
  closeOtherTabs: '다른 탭 모두 닫기 (Close Others)',
  closeTabsToRight: '우측 탭 모두 닫기 (Close to the Right)',
  closeSavedTabs: '저장된 탭 모두 닫기 (Close Saved)',
  closeAllTabs: '이 그룹의 모든 탭 닫기 (Close All)',
  splitRightMove: '우측으로 분할 이동',
  splitDownMove: '하단으로 분할 이동',
  redockToGrid: '그리드로 다시 도킹 (Re-dock)',
  redockGroupToGrid: '이 플로팅 창 전체 그리드로 도킹 (Re-dock All)',
  floatWindow: '플로팅 창으로 분리 (Float)',
  floatGroupWindow: '이 그룹 전체 플로팅 창으로 분리 (Float Group)',
  popoutWindow: '새 브라우저 창으로 팝아웃 (Pop-out)',
  popoutGroupWindow: '이 그룹 전체 팝아웃 창으로 분리 (Pop-out Group)',
  maximizeRestoreGroup: '그룹 최대화 / 복원',
  lockGroup: '그룹 잠금 (Lock Group)',
  unlockGroup: '그룹 잠금 해제 (Unlock Group)',
  switchToDrawerMode: 'Slide-Over 드로어 모드로 전환',
  switchToDockedMode: '그리드 고정 도킹 모드로 전환',

  // CommandPalette
  palettePlaceholder: '명령어, 뷰 이름, 테마 검색... (Enter 실행, Esc 닫기)',
  paletteEmpty: '일치하는 명령어가 없습니다.',
  paletteClearTooltip: '검색어 지우기',
  paletteFooterHint: '↑↓ 이동 · Enter 실행 · Esc 닫기',
  quickSwitcherTitle: '최근 사용 뷰 전환 (Quick Switcher)',
  cmdQuickSwitcher: '최근 사용 뷰 빠른 전환 (Quick Switcher)',
  cmdEqualizeSplits: '분할 비율 균등화 (Equalize Splits)',
  cmdExportLayoutJson: '레이아웃 JSON 클립보드 복사 (Export JSON)',
  cmdOpenViewPrefix: '뷰 열기',
  cmdThemePrefix: '테마 변경',
  cmdPresetPrefix: '프리셋 적용',
  cmdFocusLeftGroup: '좌측 인접 그룹으로 포커스 이동 (Focus Left Group)',
  cmdFocusRightGroup: '우측 인접 그룹으로 포커스 이동 (Focus Right Group)',
  cmdFocusUpGroup: '상단 인접 그룹으로 포커스 이동 (Focus Above Group)',
  cmdFocusDownGroup: '하단 인접 그룹으로 포커스 이동 (Focus Below Group)',
  cmdToggleLeftSidebar: '좌측 사이드바 토글 (Toggle Left Sidebar)',
  cmdToggleBottomPanel: '하단 패널 토글 (Toggle Bottom Panel)',
  cmdToggleRightSidebar: '우측 사이드바 토글 (Toggle Right Sidebar)',
  cmdToggleLeftDrawer:
    '좌측 사이드바 Slide-Over 드로어 모드 전환 (Toggle Left Drawer Mode)',
  cmdToggleRightDrawer:
    '우측 사이드바 Slide-Over 드로어 모드 전환 (Toggle Right Drawer Mode)',
  cmdToggleBottomDrawer:
    '하단 패널 Slide-Over 드로어 모드 전환 (Toggle Bottom Drawer Mode)',

  // Floating & Pop-out
  popoutButton: 'Pop-out',
  dockButton: 'Dock',
  dockBackToMainWindow: 'Dock Back to Main Window',
  rollupFloatingTooltip: '플로팅 창 접기 (Roll-up)',
  expandFloatingTooltip: '플로팅 창 펼치기 (Expand)',
  maximizeFloatingTooltip: '플로팅 창 최대화 (Maximize)',
  restoreFloatingTooltip: '플로팅 창 크기 복원 (Restore)',
  floatingResizeTooltip: '드래그하여 플로팅 창 크기 조절 (8방향 지원)',

  // StatusBar
  statusBarActive: 'Active',
  statusBarPanels: 'Panels',
  statusBarBottom: 'Bottom',

  // Drag HUD & Toasts
  hudSwapGroups: 'SWAP GROUPS · 위치 맞바꾸기',
  hudHoldAltTearOff: 'HOLD [ALT] OR DRAG OUTSIDE TO TEAR-OFF FLOAT',
  toastLayoutReset: '레이아웃이 기본 상태로 초기화되었습니다.',
  toastGroupSwapped: '두 그룹의 위치가 맞바뀌었습니다 (Swapped).',
  toastPresetApplied: '레이아웃 프리셋이 적용되었습니다.',
  toastLayoutJsonCopied: '레이아웃 JSON이 클립보드에 복사되었습니다.',
  toastGroupMovedRootEdge: '그룹 전체가 최외곽 영역으로 이동되었습니다.',
  toastGroupMovedSplit: '그룹 전체가 분할 영역으로 이동되었습니다.',
  toastTabDockedEdge: '탭이 사이드 슬롯에 도킹되었습니다.',
  toastTabDockedRootEdge: '탭이 최외곽 분할 영역에 도킹되었습니다.',
  toastTabMergedFloating: '탭이 플로팅 창에 병합되었습니다.',
  toastTabFloated: '탭이 Zero-Unmount 플로팅 창으로 분리되었습니다.',
  toastGroupFloated: '그룹 전체가 Zero-Unmount 플로팅 창으로 분리되었습니다.',
  toastTabPoppedOut: '탭이 별도 OS 브라우저 팝아웃 창으로 분리되었습니다.',
  toastGroupPoppedOut: '그룹이 다중 탭 OS 브라우저 팝아웃 창으로 분리되었습니다.'
};

/**
 * Built-in English (`en`) UI string dictionary for RedDokia.
 * @ko RedDokia 내장 영어(`en`) UI 문자열 사전입니다.
 */
export const REDDOKIA_LOCALE_EN: RedDokiaLocaleStrings = {
  // TopBar
  menuView: 'View',
  menuLayout: 'Layout',
  undoLayout: 'Undo Layout',
  redoLayout: 'Redo Layout',
  splitRight: 'Split Right',
  splitDown: 'Split Down',
  toggleZenMode: 'Toggle Maximize Group (Zen Mode)',
  resetLayout: 'Reset Default Layout',
  searchCommandPlaceholder: 'Search commands...',
  resetLayoutTooltip: 'Reset to default layout',
  undoTooltip: 'Undo Layout (Alt+Z)',
  redoTooltip: 'Redo Layout (Alt+Shift+Z)',

  // GridGroupView & Sash
  groupDragTooltip:
    'Drag to move entire group or swap with another group',
  tabDragTooltip: 'Drag to dock/reorder · Middle-click to close · Right-click menu',
  previewTabTooltip: 'Preview tab (Double-click to keep open · Right-click menu)',
  pinnedTooltip: 'Pinned (Click to unpin)',
  dirtyClosableTooltip: 'Unsaved changes (Click to close)',
  dirtyTooltip: 'Unsaved changes',
  closeTabTooltip: 'Close Tab',
  overflowTabsTooltip: 'Show all open tabs',
  splitRightHeaderTooltip: 'Split Right (Alt+Click to Split Down)',
  splitDownHeaderTooltip: 'Split Down',
  floatViewHeaderTooltip: 'Float Active Tab',
  maximizeGroupTooltip: 'Maximize Group',
  restoreGroupTooltip: 'Restore Group',
  collapsePanelTooltip: 'Collapse Panel',
  drawerActiveTooltip:
    'Slide-Over Drawer Mode (Click to switch to Grid Dock)',
  drawerInactiveTooltip:
    'Grid Dock Mode (Click to switch to Slide-Over Drawer)',
  lockedGroupTooltip: 'External tab drop locked (Locked Group)',
  emptyCenterMessage:
    'Center document area remains preserved even when all tabs are closed',
  emptyCenterSubMessage:
    'Drag a tab here to dock, or open a view from the top menu.',
  drawerResizeTooltip: 'Drag to resize Slide-Over Drawer (120fps Direct-DOM)',
  sashResizeTooltip:
    'Drag or use Arrow keys (←/→/↑/↓) when focused to resize · Double-click/Enter to equalize',
  cornerSashResizeTooltip:
    'Drag to resize both axes simultaneously (2D Corner) · Double-click to equalize',

  // TabContextMenu
  keepOpenPreview: 'Keep Open',
  renameTab: 'Rename Tab',
  pinTab: 'Pin Tab',
  unpinTab: 'Unpin Tab',
  closeTab: 'Close',
  closeOtherTabs: 'Close Others',
  closeTabsToRight: 'Close to the Right',
  closeSavedTabs: 'Close Saved',
  closeAllTabs: 'Close All',
  splitRightMove: 'Move & Split Right',
  splitDownMove: 'Move & Split Down',
  redockToGrid: 'Re-dock to Grid',
  redockGroupToGrid: 'Re-dock All Tabs to Grid',
  floatWindow: 'Float Window',
  floatGroupWindow: 'Float Entire Group',
  popoutWindow: 'Pop-out to Browser Window',
  popoutGroupWindow: 'Pop-out Entire Group',
  maximizeRestoreGroup: 'Maximize / Restore Group',
  lockGroup: 'Lock Group',
  unlockGroup: 'Unlock Group',
  switchToDrawerMode: 'Switch to Slide-Over Drawer Mode',
  switchToDockedMode: 'Switch to Pinned Grid Dock Mode',

  // CommandPalette
  palettePlaceholder:
    'Search commands, views, themes... (Enter to run, Esc to close)',
  paletteEmpty: 'No matching commands found.',
  paletteClearTooltip: 'Clear search query',
  paletteFooterHint: '↑↓ Navigate · Enter Run · Esc Close',
  quickSwitcherTitle: 'Quick Switcher (Recent Views)',
  cmdQuickSwitcher: 'Quick Switch Recent View',
  cmdEqualizeSplits: 'Equalize Split Ratios',
  cmdExportLayoutJson: 'Copy Layout JSON to Clipboard (Export JSON)',
  cmdOpenViewPrefix: 'Open View',
  cmdThemePrefix: 'Switch Theme',
  cmdPresetPrefix: 'Apply Preset',
  cmdFocusLeftGroup: 'Focus Left Group',
  cmdFocusRightGroup: 'Focus Right Group',
  cmdFocusUpGroup: 'Focus Above Group',
  cmdFocusDownGroup: 'Focus Below Group',
  cmdToggleLeftSidebar: 'Toggle Left Sidebar',
  cmdToggleBottomPanel: 'Toggle Bottom Panel',
  cmdToggleRightSidebar: 'Toggle Right Sidebar',
  cmdToggleLeftDrawer: 'Toggle Left Slide-Over Drawer Mode',
  cmdToggleRightDrawer: 'Toggle Right Slide-Over Drawer Mode',
  cmdToggleBottomDrawer: 'Toggle Bottom Slide-Over Drawer Mode',

  // Floating & Pop-out
  popoutButton: 'Pop-out',
  dockButton: 'Dock',
  dockBackToMainWindow: 'Dock Back to Main Window',
  rollupFloatingTooltip: 'Roll-up Floating Window',
  expandFloatingTooltip: 'Expand Floating Window',
  maximizeFloatingTooltip: 'Maximize Floating Window',
  restoreFloatingTooltip: 'Restore Floating Window',
  floatingResizeTooltip: 'Drag to resize Floating Window (8-way)',

  // StatusBar
  statusBarActive: 'Active',
  statusBarPanels: 'Panels',
  statusBarBottom: 'Bottom',

  // Drag HUD & Toasts
  hudSwapGroups: 'SWAP GROUPS',
  hudHoldAltTearOff: 'HOLD [ALT] OR DRAG OUTSIDE TO TEAR-OFF FLOAT',
  toastLayoutReset: 'Layout has been reset to default.',
  toastGroupSwapped: 'Groups have been swapped.',
  toastPresetApplied: 'Layout preset has been applied.',
  toastLayoutJsonCopied: 'Layout JSON copied to clipboard.',
  toastGroupMovedRootEdge: 'Entire group moved to root edge.',
  toastGroupMovedSplit: 'Entire group moved to split zone.',
  toastTabDockedEdge: 'Tab docked to edge slot.',
  toastTabDockedRootEdge: 'Tab docked to root split zone.',
  toastTabMergedFloating: 'Tab merged into floating window.',
  toastTabFloated: 'Tab detached to Zero-Unmount floating window.',
  toastGroupFloated: 'Entire group detached to Zero-Unmount floating window.',
  toastTabPoppedOut: 'Tab detached to native OS browser pop-out window.',
  toastGroupPoppedOut: 'Group detached to multi-tab OS browser pop-out window.'
};

/**
 * Lookup map of all built-in RedDokia locale dictionaries keyed by {@link RedDokiaLocale}.
 * @ko {@link RedDokiaLocale} 코드별 내장 UI 문자열 사전 매핑 객체입니다.
 */
export const REDDOKIA_LOCALES: Record<RedDokiaLocale, RedDokiaLocaleStrings> = {
  ko: REDDOKIA_LOCALE_KO,
  en: REDDOKIA_LOCALE_EN
};

/**
 * Resolves a complete {@link RedDokiaLocaleStrings} dictionary for the given locale with optional string overrides.
 * @ko 지정된 로케일의 기본 문자열 사전에 선택적 사용자 정의 문자열 오버라이드를 병합하여 반환합니다.
 *
 * @param locale - Target locale code (`'ko'` or `'en'`). Defaults to `'ko'`.
 * @ko @param locale - 대상 로케일 코드 (`'ko'` 또는 `'en'`). 기본값은 `'ko'`.
 * @param overrides - Partial dictionary of custom UI strings to override the base locale.
 * @ko @param overrides - 기본 로케일 문자열 위에 덮어쓸 부분 문자열 객체.
 * @returns Merged locale string dictionary.
 * @ko @returns 병합이 완료된 전체 로케일 문자열 사전.
 */
export function resolveRedDokiaLocale(
  locale: RedDokiaLocale = 'ko',
  overrides?: Partial<RedDokiaLocaleStrings>
): RedDokiaLocaleStrings {
  const base = REDDOKIA_LOCALES[locale] || REDDOKIA_LOCALE_KO;
  if (!overrides) return base;
  return {
    ...base,
    ...overrides
  };
}
