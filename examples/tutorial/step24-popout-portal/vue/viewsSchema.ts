import type { RedDokiaViewSchema } from 'reddokia';
import PopControlPanel from './PopControlPanel.vue';
import PopMonitorAPanel from './PopMonitorAPanel.vue';
import PopMonitorBPanel from './PopMonitorBPanel.vue';

/**
 * [EN] View registry mapping the Step 24 popout portal panels to Vue 3 Single-File Components (`.vue`).
 * [KO] Step 24 팝아웃 포털 패널들을 Vue 3 단일 파일 컴포넌트(`.vue`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step24ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'pop-control',
    title: 'Popout Portal Control',
    closable: false,
    component: PopControlPanel,
  },
  {
    id: 'pop-monitor-a',
    title: 'Monitor A (Portal)',
    badge: 'SYNC',
    component: PopMonitorAPanel,
  },
  {
    id: 'pop-monitor-b',
    title: 'Monitor B',
    component: PopMonitorBPanel,
  },
];
