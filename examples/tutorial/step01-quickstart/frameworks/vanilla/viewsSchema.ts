import type { RedDokiaViewSchema } from 'reddokia';
import { LiveBoundsPanel } from './LiveBoundsPanel';
import { WelcomePanel } from './WelcomePanel';

export const step01ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'qs-welcome',
    title: 'Welcome.ts',
    icon: 'Sparkles',
    defaultRole: 'document',
    component: WelcomePanel,
  },
  {
    id: 'qs-inspector',
    title: 'LiveBounds.ts',
    icon: 'Layers',
    defaultRole: 'document',
    component: LiveBoundsPanel,
  },
];
