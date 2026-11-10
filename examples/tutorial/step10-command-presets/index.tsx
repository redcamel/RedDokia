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

const STATUS_BADGE_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  padding: '2px 10px',
  borderRadius: 6,
  fontSize: 12,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  color: 'var(--rd-accent-teal)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
};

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
        <span style={STATUS_BADGE_STYLE}>
          Last Action: {lastCmd}
        </span>
      )}
      {...props}
    />
  );
}

export default Step10CommandPresetsExample;
