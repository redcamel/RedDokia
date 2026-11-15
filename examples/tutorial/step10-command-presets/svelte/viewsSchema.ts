import type { RedDokiaViewSchema } from 'reddokia';
import ConsolePanel from './ConsolePanel.svelte';
import DebuggerPanel from './DebuggerPanel.svelte';
import EditorPanel from './EditorPanel.svelte';

/**
 * [EN] View registry mapping the 3 command/preset panels to Svelte 5 components (`.svelte`).
 * [KO] 3개의 커맨드·프리셋 패널 뷰 ID를 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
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
