import type { RedDokiaViewSchema } from 'reddokia/svelte';
import { LiveBoundsPanel, WelcomePanel } from './panels';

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
