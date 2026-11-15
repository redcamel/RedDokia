import type { RedDokiaViewSchema } from 'reddokia';
import MonitorAPanel from './MonitorAPanel.vue';
import MonitorBPanel from './MonitorBPanel.vue';
import PopControlPanel from './PopControlPanel.vue';

/**
 * [EN] View registry mapping the Step 14 popout window panels in Vue 3.
 * [KO] Vue 3 환경에서 Step 14 멀티 모니터 팝아웃 창 패널들을 매핑하는 뷰 레지스트리입니다.
 */
export const step14ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'control',
    title: 'Popout Window Control',
    icon: 'ExternalLink',
    closable: false,
    component: PopControlPanel,
  },
  {
    id: 'monitor-a',
    title: 'Monitor A (Portal)',
    icon: 'Monitor',
    badge: 'SYNC',
    component: MonitorAPanel,
  },
  {
    id: 'monitor-b',
    title: 'Monitor B',
    icon: 'Tv',
    component: MonitorBPanel,
  },
];
