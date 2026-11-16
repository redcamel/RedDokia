import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import ConsolePanel from './ConsolePanel.svelte';
import DebuggerPanel from './DebuggerPanel.svelte';
import EditorPanel from './EditorPanel.svelte';

/**
 * [EN] View registry mapping the 3 preset & command panels to Svelte 5 components.
 * [KO] 3개의 프리셋·커맨드 패널 뷰 ID를 각각의 Svelte 5 컴포넌트와 매핑하는 뷰 레지스트리입니다.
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
