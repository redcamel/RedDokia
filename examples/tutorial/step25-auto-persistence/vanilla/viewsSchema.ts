import type { RedDokiaViewSchema } from 'reddokia';
import EditorPanel from './EditorPanel';
import NotesPanel from './NotesPanel';
import SidebarPanel from './SidebarPanel';

/**
 * [EN] View registry mapping the Step 25 auto-persistence panels to Vanilla DOM mount handlers.
 * [KO] Step 25 자동 영속화 패널들을 순수 JS/TS DOM 마운트 핸들러와 매핑하는 뷰 레지스트리입니다.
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
