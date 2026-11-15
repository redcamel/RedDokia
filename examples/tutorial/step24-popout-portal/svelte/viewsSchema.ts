import type { RedDokiaViewSchema } from 'reddokia';
import PopControlPanel from './PopControlPanel.svelte';
import MonitorAPanel from './MonitorAPanel.svelte';
import MonitorBPanel from './MonitorBPanel.svelte';

/**
 * [EN] View registry mapping the Step 24 popout portal panels to Svelte 5 components (`.svelte`).
 * [KO] Step 24 팝아웃 포털 패널들을 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step24ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'control',
    title: 'Popout Portal Control',
    closable: false,
    component: PopControlPanel,
  },
  {
    id: 'monitor-a',
    title: 'Monitor A (Portal)',
    badge: 'SYNC',
    component: MonitorAPanel,
  },
  {
    id: 'monitor-b',
    title: 'Monitor B',
    component: MonitorBPanel,
  },
];
