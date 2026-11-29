import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import alertCircleIcon from '../../../common/icons/alert-circle.svg?raw';
import folderTreeIcon from '../../../common/icons/folder-tree.svg?raw';
import sparklesIcon from '../../../common/icons/sparkles.svg?raw';
import ExplorerPanel from './ExplorerPanel.svelte';
import EditorAPanel from './EditorAPanel.svelte';
import EditorBPanel from './EditorBPanel.svelte';
import ConsolePanel from './ConsolePanel.svelte';
import ProblemsPanel from './ProblemsPanel.svelte';

/**
 * [EN] Register views with 3 icon forms — inline SVG strings (`folderTreeIcon`, `sparklesIcon`), built-in `RedDokiaIcons.Terminal`, and URL path (`'../favicon.svg'`) — plus `closable: false`.
 * [KO] 3가지 아이콘 형식 — 인라인 SVG 문자열(`folderTreeIcon`, `sparklesIcon`), 내장 `RedDokiaIcons.Terminal`, 외부 URL 경로(`'../favicon.svg'`) — 및 닫기 방지(`closable: false`) 옵션을 등록합니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'explorer',
    title: 'Explorer',
    // [EN] Inline SVG string imported via `?raw`
    // [KO] `?raw`로 가져온 인라인 SVG 문자열 지정
    icon: folderTreeIcon,
    closable: false,
    component: ExplorerPanel,
  },
  {
    id: 'editor-a',
    title: 'Editor A',
    // [EN] External SVG/image URL path can be passed directly as `icon`
    // [KO] 외부 SVG/이미지 URL 경로 문자열도 `icon`에 바로 지정할 수 있습니다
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
    // [EN] Built-in icon constant from `RedDokiaIcons`
    // [KO] 내장 `RedDokiaIcons` 상수 지정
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
