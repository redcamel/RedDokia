import 'reddokia/style.css';
import React, { useMemo, useRef, useState } from 'react';
import {
  RedDokiaWorkbench,
  type RedDokiaCommandItem,
  type RedDokiaController,
  type RedDokiaWorkbenchProps,
} from 'reddokia';
import { step10LayoutSchema, step10Presets } from './layoutSchema';
import { step10ViewsSchema } from './viewsSchema';

export function Step10CommandPresetsExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  const controllerRef = useRef<RedDokiaController | null>(null);
  const [lastCmd, setLastCmd] = useState<string>('Ready');

  const customCommands = useMemo<RedDokiaCommandItem[]>(
    () => [
      {
        id: 'cmd-run-profiler',
        label: 'Run Frame Profiler Capture',
        category: 'Diagnostics',
        shortcut: 'Alt+P',
        icon: 'Zap',
        action: () => {
          controllerRef.current?.activateView('preset-debugger');
          setLastCmd('Profiler Captured');
        },
      },
      {
        id: 'cmd-clear-build-log',
        label: 'Focus Build Console',
        category: 'Build',
        icon: 'Terminal',
        action: () => {
          controllerRef.current?.activateView('preset-console');
          setLastCmd('Console Focused');
        },
      },
    ],
    []
  );

  return (
    <RedDokiaWorkbench
      views={step10ViewsSchema}
      defaultLayout={step10LayoutSchema}
      presets={step10Presets}
      commands={customCommands}
      showTopBar={true}
      showStatusBar={true}
      onReady={(ctrl) => {
        controllerRef.current = ctrl;
      }}
      renderStatusBarRight={() => (
        <span style={{ fontSize: 11, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-accent-teal)' }}>
          Last Action: {lastCmd}
        </span>
      )}
      {...props}
    />
  );
}

export default Step10CommandPresetsExample;
