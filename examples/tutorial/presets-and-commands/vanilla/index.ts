import { RedDokiaIcons, RedDokia,
  type RedDokiaCommandItem,
  type RedDokiaController,
} from 'reddokia';
import { layoutSchema, presets } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

let controllerRef: RedDokiaController | null = null;

// [EN] Custom application commands injected into the Command Palette (Ctrl+K)
// [KO] 커맨드 팔레트(Ctrl+K)에 주입할 사용자 정의 애플리케이션 명령 목록
const customCommands: RedDokiaCommandItem[] = [
  {
    id: 'cmd-run-profiler',
    label: 'Run Frame Profiler Capture',
    category: 'Diagnostics',
    shortcut: 'Alt+P',
    icon: RedDokiaIcons.Zap,
    action: () => controllerRef?.activateView('debugger'),
  },
  {
    id: 'cmd-clear-build-log',
    label: 'Focus Build Console',
    category: 'Build',
    icon: RedDokiaIcons.Terminal,
    action: () => controllerRef?.activateView('console'),
  },
];

/**
 * [EN] Mounts the Layout Presets and Command Palette (`Ctrl+K`) workspace directly into `container`.
 * [KO] 레이아웃 프리셋(`presets`) 및 커맨드 팔레트(`Ctrl+K`) 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const instance = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
  presets: presets,
  commands: customCommands,
  showTopBar: true,
  showStatusBar: true,
  onReady: (ctrl) => {
    controllerRef = ctrl;
  },
});
