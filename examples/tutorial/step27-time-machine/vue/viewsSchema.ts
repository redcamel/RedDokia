import type { RedDokiaViewSchema } from 'reddokia';
import TmDocBPanel from './TmDocBPanel.vue';
import TmMainPanel from './TmMainPanel.vue';
import TmSidebarPanel from './TmSidebarPanel.vue';

/**
 * [EN] View registry mapping the Step 27 Time Machine panels to Vue 3 Single-File Components (`.vue`).
 * [KO] Step 27 타임머신 패널들을 Vue 3 단일 파일 컴포넌트(`.vue`)와 매핑하는 뷰 레지스트리입니다.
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
