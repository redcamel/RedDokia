import type { RedDokiaViewSchema } from 'reddokia';
import QuadNePanel from './QuadNePanel.vue';
import QuadNwPanel from './QuadNwPanel.vue';
import QuadSePanel from './QuadSePanel.vue';
import QuadSwPanel from './QuadSwPanel.vue';

/**
 * [EN] View registry mapping the 4 quadrant panels to Vue 3 Single-File Components (`.vue`).
 * [KO] 4분할 사분면 뷰 ID를 Vue 3 단일 파일 컴포넌트(`.vue`)와 매핑하는 뷰 레지스트리입니다.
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
