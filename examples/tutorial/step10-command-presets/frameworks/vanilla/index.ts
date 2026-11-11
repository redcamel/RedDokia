import { createRedDokia, type RedDokiaController } from 'reddokia';
import { step10LayoutSchema, step10Presets } from '../../layoutSchema';
import { step10ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

let controllerRef: RedDokiaController | null = null;

/**
 * [EN] Mounts the Command Palette (`Ctrl+K`) and Layout Presets workspace directly into `container`.
 * [KO] 커맨드 팔레트(`Ctrl+K`) 및 레이아웃 프리셋 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step10ViewsSchema,
  defaultLayout: step10LayoutSchema,
  presets: step10Presets,
  commands: [
    {
      id: 'cmd-run-profiler',
      label: 'Run Frame Profiler Capture',
      category: 'Diagnostics',
      shortcut: 'Alt+P',
      icon: 'Zap',
      action: () => controllerRef?.activateView('preset-debugger'),
    },
    {
      id: 'cmd-clear-build-log',
      label: 'Focus Build Console',
      category: 'Build',
      icon: 'Terminal',
      action: () => controllerRef?.activateView('preset-console'),
    },
  ],
  showTopBar: true,
  showStatusBar: true,
  onReady: ctrl => {
    controllerRef = ctrl;
  },
});
