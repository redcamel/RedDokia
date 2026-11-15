import type { RedDokiaViewSchema } from 'reddokia';
import QuadNwPanel from './QuadNwPanel.vue';
import QuadNePanel from './QuadNePanel.vue';
import QuadSwPanel from './QuadSwPanel.vue';
import QuadSePanel from './QuadSePanel.vue';

/**
 * [EN] Register the 4 quadrant views (NW, NE, SW, SE).
 * [KO] 4분할 사분면(NW, NE, SW, SE)에 들어갈 4개의 뷰를 등록합니다.
 */
export const step03ViewsSchema: RedDokiaViewSchema[] = [
  { id: 'quad-view-nw', title: 'Top-Left (NW)', component: QuadNwPanel },
  { id: 'quad-view-ne', title: 'Top-Right (NE)', component: QuadNePanel },
  { id: 'quad-view-sw', title: 'Bottom-Left (SW)', component: QuadSwPanel },
  { id: 'quad-view-se', title: 'Bottom-Right (SE)', component: QuadSePanel },
];
