import type { RedDokiaViewSchema } from 'reddokia';
import QuickstartPanel from './Panels.vue';

export const step01ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'qs-welcome',
    title: 'Welcome.vue',
    icon: 'Sparkles',
    defaultRole: 'document',
    component: QuickstartPanel,
  },
  {
    id: 'qs-inspector',
    title: 'LiveBounds.vue',
    icon: 'Layers',
    defaultRole: 'document',
    component: QuickstartPanel,
  },
];
