import type { RedDokiaViewSchema } from 'reddokia';
import TopLeftPanel from './TopLeftPanel.svelte';
import TopRightPanel from './TopRightPanel.svelte';
import BottomLeftPanel from './BottomLeftPanel.svelte';
import BottomRightPanel from './BottomRightPanel.svelte';

/**
 * [EN] Register the 4 quadrant views (NW, NE, SW, SE).
 * [KO] 4분할 사분면(NW, NE, SW, SE)에 들어갈 4개의 뷰를 등록합니다.
 */
export const step03ViewsSchema: RedDokiaViewSchema[] = [
  { id: 'top-left', title: 'Top-Left (NW)', component: TopLeftPanel },
  { id: 'top-right', title: 'Top-Right (NE)', component: TopRightPanel },
  { id: 'bottom-left', title: 'Bottom-Left (SW)', component: BottomLeftPanel },
  { id: 'bottom-right', title: 'Bottom-Right (SE)', component: BottomRightPanel },
];
