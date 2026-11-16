import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import CopilotDrawerPanel from './CopilotDrawerPanel.svelte';
import EditorPanel from './EditorPanel.svelte';
import ExplorerPanel from './ExplorerPanel.svelte';
import TerminalPanel from './TerminalPanel.svelte';

/**
 * [EN] View registry mapping the push sidebars (`explorer`, `terminal`), main stage (`editor`), and slide-over drawer (`copilot-drawer`) to Svelte 5 components.
 * [KO] 화면 분할 사이드바(`explorer`, `terminal`), 중앙 에디터(`editor`), 슬라이드 오버 드로어(`copilot-drawer`)를 Svelte 5 컴포넌트에 매핑합니다.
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
