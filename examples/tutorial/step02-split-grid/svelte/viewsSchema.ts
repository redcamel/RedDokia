import type { RedDokiaViewSchema } from 'reddokia';
import TopLeftPanel from './TopLeftPanel.svelte';
import BottomLeftPanel from './BottomLeftPanel.svelte';
import TopRightPanel from './TopRightPanel.svelte';
import BottomRightPanel from './BottomRightPanel.svelte';

/**
 * [EN] Register the 4 quad-grid panels with `id`, `title`, and `component`.
 * [KO] 4분할 그리드의 각 패널을 `id`, `title`, `component`로 등록합니다.
 */
export const step02ViewsSchema: RedDokiaViewSchema[] = [
  { id: 'top-left', title: 'Top-Left', component: TopLeftPanel },
  { id: 'bottom-left', title: 'Bottom-Left', component: BottomLeftPanel },
  { id: 'top-right', title: 'Top-Right', component: TopRightPanel },
  { id: 'bottom-right', title: 'Bottom-Right', component: BottomRightPanel },
];
