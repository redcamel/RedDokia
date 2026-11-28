/**
 * [EN] Registers 'theme-studio' (theme switcher) and 'theme-inspector' (shared themeTokens vs active themes[id] inspector).
 * [KO] 테마 전환 패널('theme-studio')과 공통 themeTokens·활성 테마 정의 인스펙터('theme-inspector')를 등록합니다.
 */
import { type RedDokiaViewSchema } from 'reddokia';
import paletteIcon from '../../../common/icons/palette.svg?raw';
import sparklesIcon from '../../../common/icons/sparkles.svg?raw';
import ThemeInspectorPanel from './ThemeInspectorPanel.svelte';
import ThemeStudioPanel from './ThemeStudioPanel.svelte';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'theme-studio',
    title: 'Theme Studio',
    icon: paletteIcon,
    closable: false,
    component: ThemeStudioPanel,
  },
  {
    id: 'theme-inspector',
    title: 'Theme Inspector',
    icon: sparklesIcon,
    component: ThemeInspectorPanel,
  },
];
