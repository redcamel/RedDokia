import type { RedDokiaViewSchema } from 'reddokia';
import SplitAlphaPanel from './SplitAlphaPanel.svelte';
import SplitBetaPanel from './SplitBetaPanel.svelte';
import SplitGammaPanel from './SplitGammaPanel.svelte';

/**
 * [EN] View registry mapping the 3 split panels to Svelte 5 components (`.svelte`).
 * [KO] 3개의 분할 영역 뷰 ID를 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step02ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'split-alpha',
    title: 'Row Left',
    icon: 'Columns',
    component: SplitAlphaPanel,
  },
  {
    id: 'split-beta',
    title: 'Col Top',
    icon: 'Rows',
    component: SplitBetaPanel,
  },
  {
    id: 'split-gamma',
    title: 'Col Bottom',
    icon: 'Layers',
    component: SplitGammaPanel,
  },
];
