import type { RedDokiaViewSchema } from 'reddokia/react';
import { SplitAlphaPanel, SplitBetaPanel, SplitGammaPanel } from './panels';

export const step02ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'split-alpha',
    title: 'Row Left',
    icon: 'Columns',
    component: SplitAlphaPanel,
  },
  {
    id: 'split-beta',
    title: 'Col Top',
    icon: 'Rows',
    component: SplitBetaPanel,
  },
  {
    id: 'split-gamma',
    title: 'Col Bottom',
    icon: 'Layers',
    component: SplitGammaPanel,
  },
];
