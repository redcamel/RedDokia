import { useMemo, useRef, useState } from 'react';
import {
  RedDokia,
  type RedDokiaCommandItem,
  type RedDokiaController,
} from 'reddokia/react';
import { step10LayoutSchema, step10Presets } from '../../layoutSchema';
import { step10ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Command Palette (`Ctrl+K`) and Layout Presets workspace in React.
 * [KO] React 환경에서 커맨드 팔레트(`Ctrl+K`) 및 레이아웃 프리셋 워크스페이스를 렌더링합니다.
 */
export function Step10CommandPresetsExample() {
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
    <RedDokia
      views={step10ViewsSchema}
      defaultLayout={step10LayoutSchema}
      // [EN] Named layout presets for one-click workspace switching
      // [KO] 원클릭 워크스페이스 전환을 위한 레이아웃 프리셋 등록
      presets={step10Presets}
      commands={customCommands}
      showTopBar={true}
      showStatusBar={true}
      renderStatusBarRight={() => <span>Last Action: {lastCmd}</span>}
      onReady={ctrl => {
        controllerRef.current = ctrl;
      }}
    />
  );
}

export default Step10CommandPresetsExample;
