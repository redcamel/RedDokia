import type { RedDokiaViewSchema } from 'reddokia';
import QuadNePanel from './QuadNePanel';
import QuadNwPanel from './QuadNwPanel';
import QuadSePanel from './QuadSePanel';
import QuadSwPanel from './QuadSwPanel';

/**
 * [EN] View registry mapping the 4 quadrant panels to Vanilla DOM mount handlers.
 * [KO] 4분할 사분면 뷰 ID를 순수 JS/TS DOM 마운트 핸들러와 매핑하는 뷰 레지스트리입니다.
 */
export const step03ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'quad-view-nw',
    title: 'Top-Left [NW]',
    icon: 'Compass',
    component: QuadNwPanel,
  },
  {
    id: 'quad-view-ne',
    title: 'Top-Right [NE]',
    icon: 'Compass',
    component: QuadNePanel,
  },
  {
    id: 'quad-view-sw',
    title: 'Bottom-Left [SW]',
    icon: 'Compass',
    component: QuadSwPanel,
  },
  {
    id: 'quad-view-se',
    title: 'Bottom-Right [SE]',
    icon: 'Compass',
    component: QuadSePanel,
  },
];
