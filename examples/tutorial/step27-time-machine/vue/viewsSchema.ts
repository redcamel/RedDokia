import type { RedDokiaViewSchema } from 'reddokia';
import DocBPanel from './DocBPanel.vue';
import MainPanel from './MainPanel.vue';
import SidebarPanel from './SidebarPanel.vue';

/**
 * [EN] View registry mapping the Step 27 Time Machine panels to Vue 3 Single-File Components (`.vue`).
 * [KO] Step 27 타임머신 패널들을 Vue 3 단일 파일 컴포넌트(`.vue`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step27ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'sidebar',
    title: 'History Sidebar',
    icon: 'panel-left',
    component: SidebarPanel,
  },
  {
    id: 'main',
    title: 'Layout Time Machine',
    closable: false,
    component: MainPanel,
  },
  {
    id: 'doc-b',
    title: 'Secondary Doc',
    component: DocBPanel,
  },
];
