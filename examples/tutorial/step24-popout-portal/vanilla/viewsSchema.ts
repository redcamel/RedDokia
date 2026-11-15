import type { RedDokiaViewSchema } from 'reddokia';
import PopControlPanel from './PopControlPanel';
import PopMonitorAPanel from './PopMonitorAPanel';
import PopMonitorBPanel from './PopMonitorBPanel';

/**
 * [EN] View registry mapping the Step 24 popout portal panels to Vanilla DOM mount handlers.
 * [KO] Step 24 팝아웃 포털 패널들을 순수 JS/TS DOM 마운트 핸들러와 매핑하는 뷰 레지스트리입니다.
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
