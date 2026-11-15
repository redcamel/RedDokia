import type { RedDokiaViewSchema } from 'reddokia';
import SplitAlphaPanel from './SplitAlphaPanel.vue';
import SplitBetaPanel from './SplitBetaPanel.vue';
import SplitGammaPanel from './SplitGammaPanel.vue';

/**
 * [EN] Map the 3 view IDs used in `layoutSchema.ts` to their components.
 * [KO] `layoutSchema.ts`에서 배치한 3개의 뷰 ID를 각각의 컴포넌트와 연결합니다.
 */
export const step02ViewsSchema: RedDokiaViewSchema[] = [
  { id: 'split-alpha', title: 'Left', component: SplitAlphaPanel },
  { id: 'split-beta', title: 'Top-Right', component: SplitBetaPanel },
  { id: 'split-gamma', title: 'Bottom-Right', component: SplitGammaPanel },
];
