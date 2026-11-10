import type { RedDokiaViewSchema } from 'reddokia/react';
import { QuadNePanel, QuadNwPanel, QuadSePanel, QuadSwPanel } from './panels';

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
