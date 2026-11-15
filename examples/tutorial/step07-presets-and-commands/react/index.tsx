import { useMemo, useRef, useState } from 'react';
import {
  RedDokia,
  type RedDokiaCommandItem,
  type RedDokiaController,
} from 'reddokia/react';
import { step07LayoutSchema, step07Presets } from '../layoutSchema';
import { step07ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Layout Presets and Command Palette (`Ctrl+K`) workspace in React.
 * [KO] React 환경에서 레이아웃 프리셋(`presets`)과 커맨드 팔레트(`Ctrl+K`) 워크스페이스를 렌더링합니다.
 */
export function Step07PresetsAndCommandsExample() {
  const controllerRef = useRef<RedDokiaController | null>(null);
  const [lastCmd, setLastCmd] = useState<string>('Ready');

  // [EN] Custom application commands injected into the Command Palette (Ctrl+K)
  // [KO] 커맨드 팔레트(Ctrl+K)에 주입할 사용자 정의 애플리케이션 명령 목록
  const customCommands = useMemo<RedDokiaCommandItem[]>(
    () => [
      {
        id: 'cmd-run-profiler',
        label: 'Run Frame Profiler Capture',
        category: 'Diagnostics',
        shortcut: 'Alt+P',
        icon: 'Zap',
        action: () => {
          controllerRef.current?.activateView('debugger');
          setLastCmd('Profiler Captured');
        },
      },
      {
        id: 'cmd-clear-build-log',
        label: 'Focus Build Console',
        category: 'Build',
        icon: 'Terminal',
        action: () => {
          controllerRef.current?.activateView('console');
          setLastCmd('Console Focused');
        },
      },
    ],
    []
  );

  return (
    <RedDokia
      views={step07ViewsSchema}
      layout={step07LayoutSchema}
      presets={step07Presets}
      commands={customCommands}
      showTopBar={true}
      showStatusBar={true}
      renderStatusBarRight={() => <span>Last Action: {lastCmd}</span>}
      onReady={(ctrl) => {
        controllerRef.current = ctrl;
      }}
    />
  );
}

export default Step07PresetsAndCommandsExample;
