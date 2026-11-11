import type { RedDokiaViewSchema } from 'reddokia';
import QuadNePanel from './QuadNePanel.svelte';
import QuadNwPanel from './QuadNwPanel.svelte';
import QuadSePanel from './QuadSePanel.svelte';
import QuadSwPanel from './QuadSwPanel.svelte';

/**
 * [EN] View registry mapping the 4 quadrant panels to Svelte 5 components (`.svelte`).
 * [KO] 4분할 사분면 뷰 ID를 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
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
