import type { RedDokiaViewSchema } from 'reddokia';
import TmDocBPanel from './TmDocBPanel.svelte';
import TmMainPanel from './TmMainPanel.svelte';
import TmSidebarPanel from './TmSidebarPanel.svelte';

/**
 * [EN] View registry mapping the Step 27 Time Machine panels to Svelte 5 components (`.svelte`).
 * [KO] Step 27 타임머신 패널들을 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step27ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'tm-sidebar',
    title: 'History Sidebar',
    icon: 'panel-left',
    component: TmSidebarPanel,
  },
  {
    id: 'tm-main',
    title: 'Layout Time Machine',
    closable: false,
    component: TmMainPanel,
  },
  {
    id: 'tm-doc-b',
    title: 'Secondary Doc',
    component: TmDocBPanel,
  },
];
