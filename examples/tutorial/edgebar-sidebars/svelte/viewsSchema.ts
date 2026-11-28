import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import fileCodeIcon from '../../../common/icons/file-code.svg?raw';
import folderTreeIcon from '../../../common/icons/folder-tree.svg?raw';
import gitBranchIcon from '../../../common/icons/git-branch.svg?raw';
import searchIcon from '../../../common/icons/search.svg?raw';
import slidersIcon from '../../../common/icons/sliders.svg?raw';
import EditorPanel from './EditorPanel.svelte';
import ExplorerPanel from './ExplorerPanel.svelte';
import GitPanel from './GitPanel.svelte';
import InspectorPanel from './InspectorPanel.svelte';
import SearchPanel from './SearchPanel.svelte';
import TerminalPanel from './TerminalPanel.svelte';

/**
 * [EN] View registry mapping 3 left EdgeBar tool windows (`explorer`, `search`, `git`), right EdgeBar (`inspector`), bottom (`terminal`), and center (`editor`) to Svelte 5 components.
 * [KO] 좌측 EdgeBar 3종(`explorer`, `search`, `git`), 우측 EdgeBar(`inspector`), 하단(`terminal`), 중앙(`editor`)을 Svelte 5 컴포넌트에 매핑합니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'explorer',
    title: 'Explorer',
    icon: folderTreeIcon,
    component: ExplorerPanel,
  },
  {
    id: 'search',
    title: 'Search',
    icon: searchIcon,
    component: SearchPanel,
  },
  {
    id: 'git',
    title: 'Source Control',
    icon: gitBranchIcon,
    badge: 3,
    component: GitPanel,
  },
  {
    id: 'editor',
    title: 'Editor',
    icon: fileCodeIcon,
    component: EditorPanel,
  },
  {
    id: 'inspector',
    title: 'Inspector',
    icon: slidersIcon,
    component: InspectorPanel,
  },
  {
    id: 'terminal',
    title: 'Terminal',
    icon: RedDokiaIcons.Terminal,
    component: TerminalPanel,
  },
];
