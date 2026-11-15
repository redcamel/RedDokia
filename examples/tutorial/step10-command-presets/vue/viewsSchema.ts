import type { RedDokiaViewSchema } from 'reddokia';
import ConsolePanel from './ConsolePanel.vue';
import DebuggerPanel from './DebuggerPanel.vue';
import EditorPanel from './EditorPanel.vue';

/**
 * [EN] View registry mapping the 3 command/preset panels to Vue 3 Single-File Components (`.vue`).
 * [KO] 3개의 커맨드·프리셋 패널 뷰 ID를 Vue 3 단일 파일 컴포넌트(`.vue`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step10ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'editor',
    title: 'EngineLoop.ts',
    icon: 'Code2',
    defaultRole: 'document',
    component: EditorPanel,
  },
  {
    id: 'console',
    title: 'Build Console',
    icon: 'Terminal',
    defaultRole: 'tool',
    component: ConsolePanel,
  },
  {
    id: 'debugger',
    title: 'Watch & Callstack',
    icon: 'Bug',
    defaultRole: 'tool',
    component: DebuggerPanel,
  },
];
