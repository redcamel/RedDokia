import type { RedDokiaViewSchema } from 'reddokia/vue';
import { LiveBoundsPanel, WelcomePanel } from './panels';

export const step01ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'qs-welcome',
    title: 'Welcome.vue',
    icon: 'Sparkles',
    defaultRole: 'document',
    component: WelcomePanel,
  },
  {
    id: 'qs-inspector',
    title: 'LiveBounds.vue',
    icon: 'Layers',
    defaultRole: 'document',
    component: LiveBoundsPanel,
  },
];
