import type { RedDokiaViewSchema } from 'reddokia';
import PersEditorPanel from './PersEditorPanel.vue';
import PersNotesPanel from './PersNotesPanel.vue';
import PersSidebarPanel from './PersSidebarPanel.vue';

/**
 * [EN] View registry mapping the Step 25 auto-persistence panels to Vue 3 Single-File Components (`.vue`).
 * [KO] Step 25 자동 영속화 패널들을 Vue 3 단일 파일 컴포넌트(`.vue`)와 매핑하는 뷰 레지스트리입니다.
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
