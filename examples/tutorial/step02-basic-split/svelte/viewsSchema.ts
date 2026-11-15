import type { RedDokiaViewSchema } from 'reddokia';
import LeftPanel from './LeftPanel.svelte';
import TopRightPanel from './TopRightPanel.svelte';
import BottomRightPanel from './BottomRightPanel.svelte';

/**
 * [EN] Map the 3 view IDs used in `layoutSchema.ts` to their components.
 * [KO] `layoutSchema.ts`에서 배치한 3개의 뷰 ID를 각각의 컴포넌트와 연결합니다.
 */
export const step02ViewsSchema: RedDokiaViewSchema[] = [
  { id: 'left', title: 'Left', component: LeftPanel },
  { id: 'top-right', title: 'Top-Right', component: TopRightPanel },
  { id: 'bottom-right', title: 'Bottom-Right', component: BottomRightPanel },
];
