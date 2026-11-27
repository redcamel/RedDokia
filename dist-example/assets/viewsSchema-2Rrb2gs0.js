var e=`import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import EditorPanel from './EditorPanel.svelte';
import ExplorerPanel from './ExplorerPanel.svelte';
import GitPanel from './GitPanel.svelte';
import InspectorPanel from './InspectorPanel.svelte';
import SearchPanel from './SearchPanel.svelte';
import TerminalPanel from './TerminalPanel.svelte';

/**
 * [EN] View registry mapping 3 left EdgeBar tool windows (\`explorer\`, \`search\`, \`git\`), right EdgeBar (\`inspector\`), bottom (\`terminal\`), and center (\`editor\`) to Svelte 5 components.
 * [KO] 좌측 EdgeBar 3종(\`explorer\`, \`search\`, \`git\`), 우측 EdgeBar(\`inspector\`), 하단(\`terminal\`), 중앙(\`editor\`)을 Svelte 5 컴포넌트에 매핑합니다.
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