import type { RedDokiaViewSchema } from 'reddokia/react';
import { CustomTabServicePanel } from './panels';

export const step18ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'ctab-api',
    title: 'API Gateway',
    icon: 'Globe',
    component: CustomTabServicePanel,
    params: { status: 'healthy', latency: '12ms' }
  },
  {
    id: 'ctab-worker',
    title: 'Shader Worker',
    icon: 'Cpu',
    component: CustomTabServicePanel,
    params: { status: 'warning', latency: '84ms' }
  },
  {
    id: 'ctab-db',
    title: 'Asset Cache DB',
    icon: 'Database',
    component: CustomTabServicePanel,
    params: { status: 'healthy', latency: '4ms' }
  }
];
