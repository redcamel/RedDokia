import type { RedDokiaViewSchema } from 'reddokia';
import PresetConsolePanel from './PresetConsolePanel';
import PresetDebuggerPanel from './PresetDebuggerPanel';
import PresetEditorPanel from './PresetEditorPanel';

/**
 * [EN] View registry mapping the 3 command/preset panels to Vanilla DOM mount handlers.
 * [KO] 3개의 커맨드·프리셋 패널 뷰 ID를 순수 JS/TS DOM 마운트 핸들러와 매핑하는 뷰 레지스트리입니다.
 */
export const step10ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'preset-editor',
    title: 'EngineLoop.ts',
    icon: 'Code2',
    defaultRole: 'document',
    component: PresetEditorPanel,
  },
  {
    id: 'preset-console',
    title: 'Build Console',
    icon: 'Terminal',
    defaultRole: 'tool',
    component: PresetConsolePanel,
  },
  {
    id: 'preset-debugger',
    title: 'Watch & Callstack',
    icon: 'Bug',
    defaultRole: 'tool',
    component: PresetDebuggerPanel,
  },
];
