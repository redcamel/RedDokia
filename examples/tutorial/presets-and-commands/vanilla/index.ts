import {
  RedDokiaIcons,
  RedDokia,
  type RedDokiaCommandItem,
} from 'reddokia';
import {
  debugLayoutSchema,
  focusLayoutSchema,
  layoutSchema,
} from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

// [EN] Custom application commands injected into the Command Palette (Ctrl+K)
// [KO] 커맨드 팔레트(Ctrl+K)에 주입할 사용자 정의 애플리케이션 명령 목록
const customCommands: RedDokiaCommandItem[] = [
  {
    id: 'cmd-layout-coding',
    label: 'Layout: Coding Workspace',
    category: 'Layout',
    icon: RedDokiaIcons.Layout,
    action: (ctrl) => ctrl.setLayout(layoutSchema),
  },
  {
    id: 'cmd-layout-debug',
    label: 'Layout: Debug Triage (50/50 Stack)',
    category: 'Layout',
    icon: RedDokiaIcons.Layout,
    action: (ctrl) => ctrl.setLayout(debugLayoutSchema),
  },
  {
    id: 'cmd-layout-focus',
    label: 'Layout: Deep Focus Mode',
    category: 'Layout',
    icon: RedDokiaIcons.Layout,
    action: (ctrl) => ctrl.setLayout(focusLayoutSchema),
  },
  {
    id: 'cmd-run-profiler',
    label: 'Run Frame Profiler Capture',
    category: 'Diagnostics',
    shortcut: 'Alt+P',
    icon: RedDokiaIcons.Zap,
    action: (ctrl) => ctrl.openView('debugger'),
  },
  {
    id: 'cmd-clear-build-log',
    label: 'Focus Build Console',
    category: 'Build',
    icon: RedDokiaIcons.Terminal,
    action: (ctrl) => ctrl.openView('console'),
  },
];

/**
 * [EN] Mounts the Layout Switching (`setLayout`) and Command Palette (`Ctrl+K`) workspace directly into `container`.
 * [KO] 레이아웃 스키마 전환(`setLayout`) 및 커맨드 팔레트(`Ctrl+K`) 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
  commands: customCommands,
});
