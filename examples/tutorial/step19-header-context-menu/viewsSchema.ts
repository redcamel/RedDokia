import type { RedDokiaViewSchema } from 'reddokia/react';
import { HeaderContextMenuPanel } from './panels';

export const step19ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'hcm-task-1',
    title: 'Pipeline Stage A',
    icon: 'Layers',
    component: HeaderContextMenuPanel
  },
  {
    id: 'hcm-task-2',
    title: 'Pipeline Stage B',
    icon: 'Cpu',
    component: HeaderContextMenuPanel
  },
  {
    id: 'hcm-logs',
    title: 'Runtime Stream',
    icon: 'Terminal',
    component: HeaderContextMenuPanel
  }
];
