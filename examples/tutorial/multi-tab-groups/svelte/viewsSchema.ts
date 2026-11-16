import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import ExplorerPanel from './ExplorerPanel.svelte';
import EditorPanel from './EditorPanel.svelte';
import InspectorPanel from './InspectorPanel.svelte';
import ConsolePanel from './ConsolePanel.svelte';
import ProblemsPanel from './ProblemsPanel.svelte';

/**
 * [EN] Register views with built-in Lucide `icon` names and `closable: false` for essential panels.
 * [KO] 내장 Lucide 아이콘 이름(`icon`)과 필수 패널 닫기 방지(`closable: false`) 옵션을 함께 등록합니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'explorer',
    title: 'Explorer',
    icon: RedDokiaIcons.FolderTree,
    closable: false,
    component: ExplorerPanel,
  },
  {
    id: 'editor-a',
    title: 'Editor A',
    icon: RedDokiaIcons.FileCode,
    component: EditorPanel,
  },
  {
    id: 'editor-b',
    title: 'Editor B',
    icon: RedDokiaIcons.Sparkles,
    component: EditorPanel,
  },
  {
    id: 'inspector',
    title: 'Inspector',
    icon: RedDokiaIcons.Sliders,
    component: InspectorPanel,
  },
  {
    id: 'console',
    title: 'Console',
    icon: RedDokiaIcons.Terminal,
    component: ConsolePanel,
  },
  {
    id: 'problems',
    title: 'Problems',
    icon: RedDokiaIcons.AlertCircle,
    component: ProblemsPanel,
  },
];
