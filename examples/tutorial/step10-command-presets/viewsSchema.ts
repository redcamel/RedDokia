import type { RedDokiaViewSchema } from 'reddokia/react';
import { PresetConsolePanel, PresetDebuggerPanel, PresetEditorPanel } from './panels';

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
