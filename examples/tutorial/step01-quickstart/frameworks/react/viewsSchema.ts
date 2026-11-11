import type { RedDokiaViewSchema } from 'reddokia';
import { LiveBoundsPanel } from './LiveBoundsPanel';
import { WelcomePanel } from './WelcomePanel';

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
