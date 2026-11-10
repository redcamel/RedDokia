import type { RedDokiaViewSchema } from 'reddokia/react';
import { LiveBoundsPanel, WelcomePanel } from './panels';

export const step01ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'qs-welcome',
    title: 'Welcome.tsx',
    icon: 'Sparkles',
    defaultRole: 'document',
    component: WelcomePanel,
  },
  {
    id: 'qs-inspector',
    title: 'LiveBounds.tsx',
    icon: 'Layers',
    defaultRole: 'document',
    component: LiveBoundsPanel,
  },
];
