import type { RedDokiaViewSchema } from 'reddokia';
import ThmInspectorPanel from './ThmInspectorPanel.svelte';
import ThmSwitcherPanel from './ThmSwitcherPanel.svelte';

/**
 * [EN] View registry mapping the Step 29 theme & i18n panels to Svelte 5 components (`.svelte`).
 * [KO] Step 29 테마 및 다국어(i18n) 패널들을 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step29ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'thm-switcher',
    title: 'Theme & Locale Deck',
    closable: false,
    component: ThmSwitcherPanel,
  },
  {
    id: 'thm-inspector',
    title: 'Live Token Inspector',
    badge: 'i18n',
    component: ThmInspectorPanel,
  },
];
