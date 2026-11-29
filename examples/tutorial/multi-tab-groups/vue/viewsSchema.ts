import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import alertCircleIcon from '../../../common/icons/alert-circle.svg?raw';
import folderTreeIcon from '../../../common/icons/folder-tree.svg?raw';
import sparklesIcon from '../../../common/icons/sparkles.svg?raw';
import ExplorerPanel from './ExplorerPanel.vue';
import EditorAPanel from './EditorAPanel.vue';
import EditorBPanel from './EditorBPanel.vue';
import ConsolePanel from './ConsolePanel.vue';
import ProblemsPanel from './ProblemsPanel.vue';

/**
 * [EN] Register views with built-in `RedDokiaIcons`, custom SVG paths (`'../favicon.svg'`), and `closable: false`.
 * [KO] 내장 아이콘(`RedDokiaIcons`), 외부 SVG 경로(`'../favicon.svg'`), 닫기 방지(`closable: false`) 옵션을 등록합니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'explorer',
    title: 'Explorer',
    // [EN] Built-in SVG icon via `RedDokiaIcons` constant
    // [KO] `RedDokiaIcons` 상수로 내장 SVG 아이콘 지정
    icon: folderTreeIcon,
    closable: false,
    component: ExplorerPanel,
  },
  {
    id: 'editor-a',
    title: 'Editor A',
    // [EN] External SVG/image URL can also be passed directly as `icon`
    // [KO] 외부 SVG/이미지 경로 문자열도 `icon`에 바로 지정할 수 있습니다
    icon: '../favicon.svg',
    component: EditorAPanel,
  },
  {
    id: 'editor-b',
    title: 'Editor B',
    icon: sparklesIcon,
    component: EditorBPanel,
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
    icon: alertCircleIcon,
    component: ProblemsPanel,
  },
];
