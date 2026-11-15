import type { RedDokiaViewSchema } from 'reddokia';
import TokenInspectorPanel from './TokenInspectorPanel.svelte';
import ThemeSwitcherPanel from './ThemeSwitcherPanel.svelte';

/**
 * [EN] View registry mapping the Step 29 theme & i18n panels to Svelte 5 components (`.svelte`).
 * [KO] Step 29 테마 및 다국어(i18n) 패널들을 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step29ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'theme-switcher',
    title: 'Theme & Locale Deck',
    closable: false,
    component: ThemeSwitcherPanel,
  },
  {
    id: 'token-inspector',
    title: 'Live Token Inspector',
    badge: 'i18n',
    component: TokenInspectorPanel,
  },
];
