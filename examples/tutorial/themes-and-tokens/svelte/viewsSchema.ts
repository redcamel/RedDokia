/**
 * [EN] Switches `dark`/`light` via `controller.setTheme()` and overrides design tokens via `themeTokens`.
 * [KO] `controller.setTheme()`로 다크/라이트 테마를 전환하고 `themeTokens`로 브랜드 디자인 토큰을 덮어씁니다.
 */
import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import ThemeStudioPanel from './ThemeStudioPanel.svelte';
import TokenPreviewPanel from './TokenPreviewPanel.svelte';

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
    title: 'Design Tokens',
    icon: RedDokiaIcons.Sparkles,
    component: TokenPreviewPanel,
  },
];
