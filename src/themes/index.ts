import type { RedDokiaTheme } from '../types';

export const DEFAULT_THEME_ID = 'ws-islands';

/**
 * SPEC 18: CSS-First 테마 레지스트리
 * - 모든 시각 색상 및 곡률(`--rd-*`)은 `src/themes/themes.css`의 `[data-reddokia-theme="..."]` 선택자에서 순수 CSS로 정의됩니다.
 * - TS 레지스트리는 120fps 지오메트리 연산에 필요한 숫자 픽셀 간격(`islandGap`)과 UI 라벨 메타데이터만 보유합니다.
 */
export const REDDOKIA_THEMES: Record<string, RedDokiaTheme> = {
  'ws-darcula': {
    id: 'ws-darcula',
    label: 'WS Darcula',
    islandGap: 0
  },
  'ws-islands': {
    id: 'ws-islands',
    label: 'WS Islands (New UI)',
    islandGap: 5
  },
  'ws-light': {
    id: 'ws-light',
    label: 'WS Light (Islands)',
    islandGap: 5
  },
  'ws-classic-light': {
    id: 'ws-classic-light',
    label: 'WS Classic Light',
    islandGap: 0
  }
};
