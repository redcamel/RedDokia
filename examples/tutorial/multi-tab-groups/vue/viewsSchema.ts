import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import ExplorerPanel from './ExplorerPanel.vue';
import EditorAPanel from './EditorAPanel.vue';
import EditorBPanel from './EditorBPanel.vue';
import ConsolePanel from './ConsolePanel.vue';
import ProblemsPanel from './ProblemsPanel.vue';

/**
 // [EN] Prevent users from closing this tab (hides the × button)
 // [KO] 사용자가 탭을 닫지 못하도록 잠금 (× 닫기 버튼 숨김)
 * [EN] Register views with built-in `RedDokiaIcons`, custom SVG paths (`'/favicon.svg'`), and `closable: false`.
 * [KO] 내장 아이콘(`RedDokiaIcons`), 외부 SVG 경로(`'/favicon.svg'`), 닫기 방지(`closable: false`) 옵션을 등록합니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'explorer',
    title: 'Explorer',
    // [EN] Built-in SVG icon via `RedDokiaIcons` constant
    // [KO] `RedDokiaIcons` 상수로 내장 SVG 아이콘 지정
    icon: RedDokiaIcons.FolderTree,
    closable: false,
    component: ExplorerPanel,
  },
  {
    id: 'editor-a',
    title: 'Editor A',
    // [EN] External SVG/image URL can also be passed directly as `icon`
    // [KO] 외부 SVG/이미지 경로 문자열도 `icon`에 바로 지정할 수 있습니다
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
