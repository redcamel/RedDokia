import type { RedDokiaViewSchema } from 'reddokia';
import LiveBoundsPanel from './LiveBoundsPanel.svelte';
import WelcomePanel from './WelcomePanel.svelte';

export const step01ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'qs-welcome',
    title: 'Welcome.svelte',
    icon: 'Sparkles',
    defaultRole: 'document',
    component: WelcomePanel,
  },
  {
    id: 'qs-inspector',
    title: 'LiveBounds.svelte',
    icon: 'Layers',
    defaultRole: 'document',
    component: LiveBoundsPanel,
  },
];
