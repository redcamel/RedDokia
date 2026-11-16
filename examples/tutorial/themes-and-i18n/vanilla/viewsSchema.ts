import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import ThemeStudioPanel from './ThemeStudioPanel';
import TokenPreviewPanel from './TokenPreviewPanel';

/**
 * [EN] Vanilla TypeScript view definitions for Themes & i18n Localization.
 * [KO] 테마 & 다국어 설정 Vanilla TypeScript 뷰 스키마 정의입니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'theme-studio',
    title: 'Theme Studio',
    icon: RedDokiaIcons.Palette,
    closable: false,
    component: ThemeStudioPanel,
  },
  {
    id: 'token-preview',
    title: 'Token Preview',
    icon: RedDokiaIcons.Sparkles,
    component: TokenPreviewPanel,
  },
];
