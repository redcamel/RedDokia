import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import CopilotDrawerPanel from './CopilotDrawerPanel';
import EditorPanel from './EditorPanel';
import ExplorerPanel from './ExplorerPanel';

/**
 * [EN] View registry mapping the docked sidebar (`explorer`), center stage (`editor`), and slide-over drawer (`copilot-drawer`) to React components.
 * [KO] 좌측 고정 사이드바(`explorer`), 중앙 에디터(`editor`), 우측 슬라이드 오버 드로어(`copilot-drawer`)를 React 컴포넌트에 매핑합니다.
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
];
