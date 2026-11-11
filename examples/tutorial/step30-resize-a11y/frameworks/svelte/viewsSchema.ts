import type { RedDokiaViewSchema } from 'reddokia';
import RszA11yBottomPanel from './RszA11yBottomPanel.svelte';
import RszA11yTopPanel from './RszA11yTopPanel.svelte';
import RszStreamMonitorPanel from './RszStreamMonitorPanel.svelte';

/**
 * [EN] View registry mapping the Step 30 120fps resize & A11y panels to Svelte 5 components (`.svelte`).
 * [KO] Step 30 120fps 리사이즈 및 접근성(A11y) 패널들을 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step30ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'rsz-stream-monitor',
    title: '120fps Resize Stream',
    badge: '0-GC',
    closable: false,
    component: RszStreamMonitorPanel,
  },
  {
    id: 'rsz-a11y-top',
    title: 'WAI-ARIA Sash Guide',
    component: RszA11yTopPanel,
  },
  {
    id: 'rsz-a11y-bottom',
    title: 'Equalize & Corner Sash',
    component: RszA11yBottomPanel,
  },
];
