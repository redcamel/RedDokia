import type { RedDokiaTheme } from '../types';

/**
 * Default theme identifier applied when no explicit theme is configured.
 * @ko 별도의 테마가 지정되지 않았을 때 기본으로 적용되는 테마 식별자입니다.
 */
export const DEFAULT_THEME_ID = 'dark';

/**
 * Built-in themes (`dark` and `light`) shipped with RedDokia.
 * @ko RedDokia에서 기본 제공하는 내장 테마(`dark`, `light`) 레지스트리입니다.
 */
export const REDDOKIA_THEMES: Record<string, RedDokiaTheme> = {
  dark: {
    id: 'dark',
    islandGap: 5
  },
  light: {
    id: 'light',
    islandGap: 5
  }
};
