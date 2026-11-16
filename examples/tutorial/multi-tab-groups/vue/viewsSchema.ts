import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import ExplorerPanel from './ExplorerPanel.vue';
import EditorAPanel from './EditorAPanel.vue';
import EditorBPanel from './EditorBPanel.vue';
import InspectorPanel from './InspectorPanel.vue';
import ConsolePanel from './ConsolePanel.vue';
import ProblemsPanel from './ProblemsPanel.vue';

/**
 * [EN] Register views with built-in `RedDokiaIcons`, custom SVG paths (`'/favicon.svg'`), and `closable: false`.
 * [KO] 내장 아이콘(`RedDokiaIcons`), 외부 SVG 경로(`'/favicon.svg'`), 닫기 방지(`closable: false`) 옵션을 등록합니다.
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
    icon: '/favicon.svg',
    component: EditorAPanel,
  },
  {
    id: 'editor-b',
    title: 'Editor B',
    icon: RedDokiaIcons.Sparkles,
    component: EditorBPanel,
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
