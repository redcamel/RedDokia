import type { RedDokiaViewSchema } from 'reddokia/react';
import { PopControlPanel, PopMonitorAPanel, PopMonitorBPanel } from './panels';

export const step24ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'pop-control',
    title: 'Popout Portal Control',
    closable: false,
    component: PopControlPanel
  },
  {
    id: 'pop-monitor-a',
    title: 'Monitor A (Portal)',
    badge: 'SYNC',
    component: PopMonitorAPanel
  },
  {
    id: 'pop-monitor-b',
    title: 'Monitor B',
    component: PopMonitorBPanel
  }
];
