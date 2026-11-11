import type { RedDokiaViewSchema } from 'reddokia';
import QuickstartPanel from './Panels.svelte';

export const step01ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'qs-welcome',
    title: 'Welcome.svelte',
    icon: 'Sparkles',
    defaultRole: 'document',
    component: QuickstartPanel,
  },
  {
    id: 'qs-inspector',
    title: 'LiveBounds.svelte',
    icon: 'Layers',
    defaultRole: 'document',
    component: QuickstartPanel,
  },
];
