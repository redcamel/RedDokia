import type { RedDokiaViewSchema } from 'reddokia';
import SplitAlphaPanel from './SplitAlphaPanel.vue';
import SplitBetaPanel from './SplitBetaPanel.vue';
import SplitGammaPanel from './SplitGammaPanel.vue';

/**
 * [EN] View registry mapping the 3 split panels to Vue 3 Single-File Components (`.vue`).
 * [KO] 3개의 분할 영역 뷰 ID를 Vue 3 단일 파일 컴포넌트(`.vue`)와 매핑하는 뷰 레지스트리입니다.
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
