import type {
  RedDokiaLocale,
  RedDokiaLocaleOverrides,
  RedDokiaLocaleStrings
} from '../types';

/**
 * Built-in Korean (`ko`) UI string dictionary for RedDokia.
 * @ko RedDokia 내장 한국어(`ko`) UI 문자열 사전입니다.
 */
const REDDOKIA_LOCALE_KO: RedDokiaLocaleStrings = {
  // GridGroupDom & Sash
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
    '탭을 이곳으로 드래그하거나, emptyContents 옵션으로 이 화면을 자유롭게 커스텀하세요.',
  sashResizeTooltip:
    '드래그하여 크기 조절 · 더블클릭하여 균등 분할',

  // TabContextMenu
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
  collapsePanel: '패널 접기',
  lockGroup: '그룹 잠금 (Lock Group)',
  unlockGroup: '그룹 잠금 해제 (Unlock Group)',

  // Floating & Pop-out
  redockToMainWindow: '메인 창으로 복귀 (Re-dock)',
  redockToEdgeBar: '에지바로 다시 도킹',
  floatingResizeTooltip: '드래그하여 플로팅 창 크기 조절 (8방향 지원)',

  // EdgeBar Icon Context Menu
  edgeHide: '숨기기',
  edgeMoveTo: '다음으로 이동',
  edgeShowToolWindowNames: '도구 창 이름 표시',
  edgeSlotLeftTop: '왼쪽 맨 위',
  edgeSlotLeftBottom: '왼쪽 맨 아래',
  edgeSlotBottomLeft: '맨 아래 왼쪽',
  edgeSlotBottomRight: '맨 아래 오른쪽',
  edgeSlotRightBottom: '오른쪽 맨 아래',
  edgeSlotRightTop: '오른쪽 맨 위'
};

/**
 * Built-in English (`en`) UI string dictionary for RedDokia.
 * @ko RedDokia 내장 영어(`en`) UI 문자열 사전입니다.
 */
const REDDOKIA_LOCALE_EN: RedDokiaLocaleStrings = {
  // GridGroupDom & Sash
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
    'Drag a tab here, or customize this screen using the emptyContents option.',
  sashResizeTooltip:
    'Drag to resize · Double-click to equalize',

  // TabContextMenu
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
  collapsePanel: 'Collapse Panel',
  lockGroup: 'Lock Group',
  unlockGroup: 'Unlock Group',

  // Floating & Pop-out
  redockToMainWindow: 'Re-dock to Main Window',
  redockToEdgeBar: 'Dock Back to EdgeBar',
  floatingResizeTooltip: 'Drag to resize Floating Window (8-way)',

  // EdgeBar Icon Context Menu
  edgeHide: 'Hide',
  edgeMoveTo: 'Move to',
  edgeShowToolWindowNames: 'Show Tool Window Names',
  edgeSlotLeftTop: 'Left Top',
  edgeSlotLeftBottom: 'Left Bottom',
  edgeSlotBottomLeft: 'Bottom Left',
  edgeSlotBottomRight: 'Bottom Right',
  edgeSlotRightBottom: 'Right Bottom',
  edgeSlotRightTop: 'Right Top'
};

/**
 * Built-in Japanese (`ja`) UI string dictionary for RedDokia.
 * @ko RedDokia 내장 일본어(`ja`) UI 문자열 사전입니다.
 */
const REDDOKIA_LOCALE_JA: RedDokiaLocaleStrings = {
  // GridGroupDom & Sash
  pinnedTooltip: 'ピン留め済み（クリックして解除）',
  dirtyClosableTooltip: '未保存の変更あり（クリックして閉じる）',
  dirtyTooltip: '未保存の変更あり',
  closeTabTooltip: 'タブを閉じる',
  overflowTabsTooltip: '開いているすべてのタブを表示',
  restoreGroupTooltip: 'グループサイズを復元 (Restore Group)',
  collapsePanelTooltip: 'パネルを折りたたむ',
  lockedGroupTooltip: '外部タブドロップがロックされています (Locked Group)',
  emptyContentsMessage: '開いているタブはありません',
  emptyContentsSubMessage:
    'タブをここにドラッグするか、emptyContents オプションでこの画面をカスタマイズできます。',
  sashResizeTooltip:
    'ドラッグしてサイズ調整 · ダブルクリックで均等分割',

  // TabContextMenu
  pinTab: 'タブをピン留め (Pin Tab)',
  unpinTab: 'ピン留めを解除 (Unpin Tab)',
  closeTab: '閉じる (Close)',
  closeOtherTabs: '他のタブをすべて閉じる (Close Others)',
  closeTabsToRight: '右側のタブをすべて閉じる (Close to the Right)',
  closeSavedTabs: '保存済みのタブをすべて閉じる (Close Saved)',
  closeAllTabs: 'このグループのタブをすべて閉じる (Close All)',
  splitRightMove: '右へ分割して移動',
  splitDownMove: '下へ分割して移動',
  redockToGrid: 'グリッドに再ドッキング (Re-dock)',
  redockGroupToGrid: 'このフローティングウィンドウをすべて再ドッキング (Re-dock All)',
  floatWindow: 'フローティングウィンドウに分離 (Float)',
  floatGroupWindow: 'グループ全体をフローティングに分離 (Float Group)',
  popoutWindow: '新しいブラウザウィンドウへポップアウト (Pop-out)',
  popoutGroupWindow: 'グループ全体をポップアウト (Pop-out Group)',
  maximizeRestoreGroup: 'グループの最大化 / 元に戻す',
  collapsePanel: 'パネルを折りたたむ',
  lockGroup: 'グループをロック (Lock Group)',
  unlockGroup: 'グループのロックを解除 (Unlock Group)',

  // Floating & Pop-out
  redockToMainWindow: 'メインウィンドウへ戻す (Re-dock)',
  redockToEdgeBar: 'エッジバーへ再ドッキング',
  floatingResizeTooltip: 'ドラッグしてフローティングウィンドウをリサイズ（8方向対応）',

  // EdgeBar Icon Context Menu
  edgeHide: '非表示',
  edgeMoveTo: '移動先',
  edgeShowToolWindowNames: 'ツールウィンドウ名を表示',
  edgeSlotLeftTop: '左上',
  edgeSlotLeftBottom: '左下',
  edgeSlotBottomLeft: '下側・左',
  edgeSlotBottomRight: '下側・右',
  edgeSlotRightBottom: '右下',
  edgeSlotRightTop: '右上'
};

/**
 * Lookup map of built-in RedDokia locale dictionaries (`ko`, `en`, `ja`).
 * @ko RedDokia 기본 내장 UI 문자열 사전(`ko`, `en`, `ja`) 매핑 객체입니다.
 */
const REDDOKIA_LOCALES: Record<string, RedDokiaLocaleStrings> = {
  ko: REDDOKIA_LOCALE_KO,
  en: REDDOKIA_LOCALE_EN,
  ja: REDDOKIA_LOCALE_JA
};

function isPerLocaleOverrideMap(
  overrides: RedDokiaLocaleOverrides
): overrides is Record<string, Partial<RedDokiaLocaleStrings> | undefined> {
  for (const key in overrides) {
    const value = (overrides as Record<string, unknown>)[key];
    if (value !== null && typeof value === 'object') {
      return true;
    }
  }
  return false;
}

/**
 * Resolves a complete {@link RedDokiaLocaleStrings} dictionary for the given locale with optional string overrides.
 * Built-in dictionaries exist for `'en'`, `'ko'`, and `'ja'`; custom locale codes (e.g. `'fr'`, `'zh-CN'`) fall back to `'en'` and merge `overrides[locale]`.
 * @ko 지정된 로케일의 기본 문자열 사전에 선택적 사용자 정의 문자열 오버라이드를 병합하여 반환합니다. `'en'`·`'ko'`·`'ja'`는 기본 사전을 사용하며, 커스텀 로케일 코드(`'fr'`, `'zh-CN'` 등)는 `'en'`을 베이스로 `overrides[locale]`을 병합합니다.
 *
 * @param locale - Target locale code (`'en'`, `'ko'`, `'ja'`, or any custom locale string). Defaults to `'en'`.
 * @ko @param locale - 대상 로케일 코드 (`'en'`, `'ko'`, `'ja'` 또는 임의의 커스텀 로케일 문자열). 기본값은 `'en'`.
 * @param overrides - Flat partial dictionary or per-locale map (e.g. `{ ko, en, ja, fr }`) of custom UI strings.
 * @ko @param overrides - 기본 로케일 문자열 위에 덮어쓸 단일 부분 객체 또는 언어별 맵(`{ ko, en, ja, fr }` 등).
 * @returns Merged locale string dictionary.
 * @ko @returns 병합이 완료된 전체 로케일 문자열 사전.
 */
export function resolveRedDokiaLocale(
  locale: RedDokiaLocale = 'en',
  overrides?: RedDokiaLocaleOverrides
): RedDokiaLocaleStrings {
  const base = REDDOKIA_LOCALES[locale] || REDDOKIA_LOCALE_EN;
  if (!overrides) return base;
  if (isPerLocaleOverrideMap(overrides)) {
    const perLocale = overrides[locale];
    if (!perLocale) return base;
    return {
      ...base,
      ...perLocale
    };
  }
  return {
    ...base,
    ...overrides
  };
}
