import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import CopilotDrawerPanel from './CopilotDrawerPanel';
import EditorPanel from './EditorPanel';
import ExplorerPanel from './ExplorerPanel';
import TerminalPanel from './TerminalPanel';

/**
 * [EN] View registry mapping the push sidebars (`explorer`, `terminal`), main stage (`editor`), and slide-over drawer (`copilot-drawer`) to pure DOM mount handlers.
 * [KO] 화면 분할 사이드바(`explorer`, `terminal`), 중앙 에디터(`editor`), 슬라이드 오버 드로어(`copilot-drawer`)를 순수 DOM 마운트 핸들러에 매핑합니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'explorer',
    title: 'Explorer',
    icon: RedDokiaIcons.FolderTree,
    component: ExplorerPanel,
  },
  {
    id: 'editor',
    title: 'Editor',
    icon: RedDokiaIcons.FileCode,
    component: EditorPanel,
  },
  {
    id: 'copilot-drawer',
    title: 'Copilot Drawer',
    icon: RedDokiaIcons.Sparkles,
    component: CopilotDrawerPanel,
  },
  {
    id: 'terminal',
    title: 'Terminal',
    icon: RedDokiaIcons.Terminal,
    component: TerminalPanel,
  },
];
