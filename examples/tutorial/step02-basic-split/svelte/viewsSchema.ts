import type { RedDokiaViewSchema } from 'reddokia';
import SplitAlphaPanel from './SplitAlphaPanel.svelte';
import SplitBetaPanel from './SplitBetaPanel.svelte';
import SplitGammaPanel from './SplitGammaPanel.svelte';

/**
 * [EN] Map the 3 view IDs used in `layoutSchema.ts` to their components.
 * [KO] `layoutSchema.ts`에서 배치한 3개의 뷰 ID를 각각의 컴포넌트와 연결합니다.
 */
export const step02ViewsSchema: RedDokiaViewSchema[] = [
  { id: 'split-alpha', title: 'Left', component: SplitAlphaPanel },
  { id: 'split-beta', title: 'Top-Right', component: SplitBetaPanel },
  { id: 'split-gamma', title: 'Bottom-Right', component: SplitGammaPanel },
];
