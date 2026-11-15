import type { RedDokiaViewSchema } from 'reddokia';
import PersEditorPanel from './PersEditorPanel';
import PersNotesPanel from './PersNotesPanel';
import PersSidebarPanel from './PersSidebarPanel';

/**
 * [EN] View registry mapping the Step 25 auto-persistence panels to React functional components.
 * [KO] Step 25 자동 영속화 패널들을 React 함수 컴포넌트와 매핑하는 뷰 레지스트리입니다.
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
