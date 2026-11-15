import type { RedDokiaViewSchema } from 'reddokia';
import ConsolePanel from './ConsolePanel';
import DebuggerPanel from './DebuggerPanel';
import EditorPanel from './EditorPanel';

/**
 * [EN] View registry mapping the 3 command/preset panels to Vanilla DOM mount handlers.
 * [KO] 3개의 커맨드·프리셋 패널 뷰 ID를 순수 JS/TS DOM 마운트 핸들러와 매핑하는 뷰 레지스트리입니다.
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
