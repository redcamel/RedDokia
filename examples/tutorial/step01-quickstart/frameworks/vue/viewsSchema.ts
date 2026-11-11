import type { RedDokiaViewSchema } from 'reddokia';
import LiveBoundsPanel from './LiveBoundsPanel.vue';
import WelcomePanel from './WelcomePanel.vue';

export const step01ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'qs-welcome',
    title: 'Welcome.vue',
    icon: 'Sparkles',
    component: WelcomePanel,
  },
  {
    id: 'qs-inspector',
    title: 'LiveBounds.vue',
    icon: 'Layers',
    component: LiveBoundsPanel,
  },
];
