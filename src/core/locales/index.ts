import type { RedDokiaLocale, RedDokiaLocaleStrings } from '../types';

/**
 * Built-in Korean (`ko`) UI string dictionary for RedDokia.
 * @ko RedDokia 내장 한국어(`ko`) UI 문자열 사전입니다.
 */
export const REDDOKIA_LOCALE_KO: RedDokiaLocaleStrings = {
  // GridGroupView & Sash
  groupDragTooltip:
    '드래그하여 이 그룹 전체 이동 또는 다른 그룹과 위치 맞바꾸기 (Group Drag & Swap)',
  pinnedTooltip: '고정됨 (클릭하여 고정 해제)',
  dirtyClosableTooltip: '저장되지 않은 변경사항 (클릭하여 닫기)',
  dirtyTooltip: '저장되지 않은 변경사항',
  closeTabTooltip: '탭 닫기',
  overflowTabsTooltip: '열려 있는 전체 탭 목록 보기',
  restoreGroupTooltip: '그룹 크기 복원 (Restore Group)',
  collapsePanelTooltip: '패널 접기',
  lockedGroupTooltip: '외부 탭 드롭 잠금 활성화됨 (Locked Group)',
  emptyContentsMessage: '열려 있는 탭이 없습니다',
  emptyContentsSubMessage:
    '탭을 이곳으로 드래그하거나, renderEmptyContents 옵션으로 이 화면을 자유롭게 커스텀하세요.',
  sashResizeTooltip:
    '드래그 또는 포커스 후 방향키(←/→/↑/↓)로 크기 조절 · 더블클릭/Enter로 균등 분할',
  cornerSashResizeTooltip:
    '드래그하여 가로·세로 동시 리사이즈 (2D Corner) · 더블클릭하여 십자 균등 분할',

  // TabContextMenu
  keepOpenPreview: '정규 탭으로 유지 (Keep Open)',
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

  // Floating & Pop-out
  dockBackToMainWindow: 'Dock Back to Main Window',
  rollupFloatingTooltip: '플로팅 창 접기 (Roll-up)',
  expandFloatingTooltip: '플로팅 창 펼치기 (Expand)',
  floatingResizeTooltip: '드래그하여 플로팅 창 크기 조절 (8방향 지원)',

  // StatusBar
  statusBarActive: 'Active',

  // Drag HUD
  hudSwapGroups: 'SWAP GROUPS · 위치 맞바꾸기',
  hudHoldAltTearOff: 'HOLD [ALT] OR DRAG OUTSIDE TO TEAR-OFF FLOAT'
};

/**
 * Built-in English (`en`) UI string dictionary for RedDokia.
 * @ko RedDokia 내장 영어(`en`) UI 문자열 사전입니다.
 */
export const REDDOKIA_LOCALE_EN: RedDokiaLocaleStrings = {
  // GridGroupView & Sash
  groupDragTooltip:
    'Drag to move entire group or swap with another group',
  pinnedTooltip: 'Pinned (Click to unpin)',
  dirtyClosableTooltip: 'Unsaved changes (Click to close)',
  dirtyTooltip: 'Unsaved changes',
  closeTabTooltip: 'Close Tab',
  overflowTabsTooltip: 'Show all open tabs',
  restoreGroupTooltip: 'Restore Group',
  collapsePanelTooltip: 'Collapse Panel',
  lockedGroupTooltip: 'External tab drop locked (Locked Group)',
  emptyContentsMessage: 'No open tabs',
  emptyContentsSubMessage:
    'Drag a tab here, or customize this screen using the renderEmptyContents option.',
  sashResizeTooltip:
    'Drag or use Arrow keys (←/→/↑/↓) when focused to resize · Double-click/Enter to equalize',
  cornerSashResizeTooltip:
    'Drag to resize both axes simultaneously (2D Corner) · Double-click to equalize',

  // TabContextMenu
  keepOpenPreview: 'Keep Open',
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

  // Floating & Pop-out
  dockBackToMainWindow: 'Dock Back to Main Window',
  rollupFloatingTooltip: 'Roll-up Floating Window',
  expandFloatingTooltip: 'Expand Floating Window',
  floatingResizeTooltip: 'Drag to resize Floating Window (8-way)',

  // StatusBar
  statusBarActive: 'Active',

  // Drag HUD
  hudSwapGroups: 'SWAP GROUPS',
  hudHoldAltTearOff: 'HOLD [ALT] OR DRAG OUTSIDE TO TEAR-OFF FLOAT'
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
 * @param locale - Target locale code (`'en'` or `'ko'`). Defaults to `'en'`.
 * @ko @param locale - 대상 로케일 코드 (`'en'` 또는 `'ko'`). 기본값은 `'en'`.
 * @param overrides - Partial dictionary of custom UI strings to override the base locale.
 * @ko @param overrides - 기본 로케일 문자열 위에 덮어쓸 부분 문자열 객체.
 * @returns Merged locale string dictionary.
 * @ko @returns 병합이 완료된 전체 로케일 문자열 사전.
 */
export function resolveRedDokiaLocale(
  locale: RedDokiaLocale = 'en',
  overrides?: Partial<RedDokiaLocaleStrings>
): RedDokiaLocaleStrings {
  const base = REDDOKIA_LOCALES[locale] || REDDOKIA_LOCALE_EN;
  if (!overrides) return base;
  return {
    ...base,
    ...overrides
  };
}
