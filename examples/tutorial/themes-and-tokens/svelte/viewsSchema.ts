/**
 * [EN] Registers 'theme-studio' (theme switcher) and 'theme-inspector' (shared themeTokens vs active themes[id] inspector).
 * [KO] 테마 전환 패널('theme-studio')과 공통 themeTokens·활성 테마 정의 인스펙터('theme-inspector')를 등록합니다.
 */
import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import ThemeInspectorPanel from './ThemeInspectorPanel.svelte';
import ThemeStudioPanel from './ThemeStudioPanel.svelte';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'theme-studio',
    title: 'Theme Studio',
    icon: RedDokiaIcons.Palette,
    closable: false,
    component: ThemeStudioPanel,
  },
  {
    id: 'theme-inspector',
    title: 'Theme Inspector',
    icon: RedDokiaIcons.Sparkles,
    component: ThemeInspectorPanel,
  },
];
