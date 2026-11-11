import type { RedDokiaViewSchema } from 'reddokia';
import SplitAlphaPanel from './SplitAlphaPanel';
import SplitBetaPanel from './SplitBetaPanel';
import SplitGammaPanel from './SplitGammaPanel';

/**
 * [EN] View registry mapping the 3 split panels to Vanilla DOM mount handlers.
 * [KO] 3개의 분할 영역 뷰 ID를 순수 JS/TS DOM 마운트 핸들러와 매핑하는 뷰 레지스트리입니다.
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
