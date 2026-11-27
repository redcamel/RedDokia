var e=`import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import EditorPanel from './EditorPanel';
import ExplorerPanel from './ExplorerPanel';
import GitPanel from './GitPanel';
import InspectorPanel from './InspectorPanel';
import SearchPanel from './SearchPanel';
import TerminalPanel from './TerminalPanel';

/**
 * [EN] View registry mapping 3 left EdgeBar tool windows (\`explorer\`, \`search\`, \`git\`), right EdgeBar (\`inspector\`), bottom (\`terminal\`), and center (\`editor\`) to pure DOM mount handlers.
 * [KO] 좌측 EdgeBar 3종(\`explorer\`, \`search\`, \`git\`), 우측 EdgeBar(\`inspector\`), 하단(\`terminal\`), 중앙(\`editor\`)을 순수 DOM 마운트 핸들러에 매핑합니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'explorer',
    title: 'Explorer',
    icon: RedDokiaIcons.FolderTree,
    component: ExplorerPanel,
  },
  {
    id: 'search',
    title: 'Search',
    icon: RedDokiaIcons.Search,
    component: SearchPanel,
  },
  {
    id: 'git',
    title: 'Source Control',
    icon: RedDokiaIcons.GitBranch,
    badge: 3,
    component: GitPanel,
  },
  {
    id: 'editor',
    title: 'Editor',
    icon: RedDokiaIcons.FileCode,
    component: EditorPanel,
  },
  {
    id: 'inspector',
    title: 'Inspector',
    icon: RedDokiaIcons.Sliders,
    component: InspectorPanel,
  },
  {
    id: 'terminal',
    title: 'Terminal',
    icon: RedDokiaIcons.Terminal,
    component: TerminalPanel,
  },
];
`;export{e as default};