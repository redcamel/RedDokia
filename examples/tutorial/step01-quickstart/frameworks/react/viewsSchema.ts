import type { RedDokiaViewSchema } from 'reddokia';
import LiveBoundsPanel from './LiveBoundsPanel';
import WelcomePanel from './WelcomePanel';

export const step01ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'qs-welcome',
    title: 'Welcome.tsx',
    icon: 'Sparkles',
    component: WelcomePanel,
  },
  {
    id: 'qs-inspector',
    title: 'LiveBounds.tsx',
    icon: 'Layers',
    component: LiveBoundsPanel,
  },
];
