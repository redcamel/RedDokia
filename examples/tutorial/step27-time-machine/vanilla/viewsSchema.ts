import type { RedDokiaViewSchema } from 'reddokia';
import DocBPanel from './DocBPanel';
import MainPanel from './MainPanel';
import SidebarPanel from './SidebarPanel';

/**
 * [EN] View registry mapping the Step 27 Time Machine panels to Vanilla DOM mount handlers.
 * [KO] Step 27 타임머신 패널들을 순수 JS/TS DOM 마운트 핸들러와 매핑하는 뷰 레지스트리입니다.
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
