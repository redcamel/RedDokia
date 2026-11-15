import type { RedDokiaViewSchema } from 'reddokia';
import ExternalControlledPanel from './ExternalControlledPanel.svelte';

/**
 * [EN] View registry mapping the 3 columns (`nav`, `editor`, `preview`) to the Svelte 5 component (`.svelte`).
 * [KO] 3열 뷰 ID(`nav`, `editor`, `preview`)를 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step20ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'nav',
    title: 'Project Nav',
    icon: 'ListTree',
    component: ExternalControlledPanel,
  },
  {
    id: 'editor',
    title: 'Main Code Stage',
    icon: 'Code2',
    component: ExternalControlledPanel,
  },
  {
    id: 'preview',
    title: 'Live Canvas',
    icon: 'Monitor',
    component: ExternalControlledPanel,
  },
];
