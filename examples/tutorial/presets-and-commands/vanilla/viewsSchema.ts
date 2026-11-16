import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import ConsolePanel from './ConsolePanel';
import DebuggerPanel from './DebuggerPanel';
import EditorPanel from './EditorPanel';

/**
 * [EN] View registry mapping the 3 preset & command panels to pure DOM mount handlers.
 * [KO] 3개의 프리셋·커맨드 패널 뷰 ID를 각각의 순수 DOM 마운트 핸들러와 매핑하는 뷰 레지스트리입니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'editor',
    title: 'Editor',
    icon: RedDokiaIcons.Code2,
    component: EditorPanel,
  },
  {
    id: 'console',
    title: 'Console',
    icon: RedDokiaIcons.Terminal,
    component: ConsolePanel,
  },
  {
    id: 'debugger',
    title: 'Debugger',
    icon: RedDokiaIcons.Bug,
    component: DebuggerPanel,
  },
];
