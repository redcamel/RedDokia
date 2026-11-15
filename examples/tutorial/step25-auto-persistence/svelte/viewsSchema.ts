import type { RedDokiaViewSchema } from 'reddokia';
import PersEditorPanel from './PersEditorPanel.svelte';
import PersNotesPanel from './PersNotesPanel.svelte';
import PersSidebarPanel from './PersSidebarPanel.svelte';

/**
 * [EN] View registry mapping the Step 25 auto-persistence panels to Svelte 5 components (`.svelte`).
 * [KO] Step 25 자동 영속화 패널들을 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step25ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'pers-sidebar',
    title: 'Explorer',
    closable: false,
    component: PersSidebarPanel,
  },
  {
    id: 'pers-editor',
    title: 'Persistence Guide',
    component: PersEditorPanel,
  },
  {
    id: 'pers-notes',
    title: 'Scratchpad',
    component: PersNotesPanel,
  },
];
