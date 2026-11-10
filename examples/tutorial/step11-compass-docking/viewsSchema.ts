import type { RedDokiaViewSchema } from 'reddokia/react';
import { CompassDockingPanel } from './panels';

export const step11ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'compass-tab-1',
    title: 'Scene Camera',
    icon: 'Compass',
    component: CompassDockingPanel,
    params: { badgeText: 'SOURCE 01', accent: 'var(--rd-accent)' }
  },
  {
    id: 'compass-tab-2',
    title: 'Light Rig',
    icon: 'Sparkles',
    component: CompassDockingPanel,
    params: { badgeText: 'SOURCE 02', accent: 'var(--rd-accent-teal)' }
  },
  {
    id: 'compass-tab-3',
    title: 'Material Graph',
    icon: 'Layers',
    component: CompassDockingPanel,
    params: { badgeText: 'SOURCE 03', accent: 'var(--rd-accent)' }
  },
  {
    id: 'compass-target-a',
    title: 'Target Viewport A',
    icon: 'Monitor',
    component: CompassDockingPanel,
    params: { badgeText: 'TARGET A', accent: 'var(--rd-accent-teal)' }
  },
  {
    id: 'compass-target-b',
    title: 'Target Inspector B',
    icon: 'Sliders',
    component: CompassDockingPanel,
    params: { badgeText: 'TARGET B', accent: 'var(--rd-accent)' }
  }
];
