import type { RedDokiaViewSchema } from 'reddokia';
import EditorPanel from './EditorPanel.vue';
import NotesPanel from './NotesPanel.vue';
import SidebarPanel from './SidebarPanel.vue';

/**
 * [EN] View registry mapping the Step 25 auto-persistence panels to Vue 3 Single-File Components (`.vue`).
 * [KO] Step 25 자동 영속화 패널들을 Vue 3 단일 파일 컴포넌트(`.vue`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step25ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'sidebar',
    title: 'Explorer',
    closable: false,
    component: SidebarPanel,
  },
  {
    id: 'editor',
    title: 'Persistence Guide',
    component: EditorPanel,
  },
  {
    id: 'notes',
    title: 'Scratchpad',
    component: NotesPanel,
  },
];
