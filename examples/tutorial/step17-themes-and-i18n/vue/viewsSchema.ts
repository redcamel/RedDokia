import type { RedDokiaViewSchema } from 'reddokia/vue';
import ThemeStudioPanel from './ThemeStudioPanel.vue';
import TokenPreviewPanel from './TokenPreviewPanel.vue';

/**
 * [EN] Vue 3 view definitions for Step 17 (Themes & i18n Localization).
 * [KO] Step 17 (테마 & 다국어 설정) Vue 3 뷰 스키마 정의입니다.
 */
export const step17ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'theme-studio',
    title: 'Theme & i18n Studio',
    icon: 'Palette',
    closable: false,
    component: ThemeStudioPanel,
  },
  {
    id: 'token-preview',
    title: 'CSS Token Preview',
    icon: 'Sparkles',
    component: TokenPreviewPanel,
  },
];
