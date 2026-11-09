import type { RedDokiaLayoutSchema } from 'reddokia';

export const step01LayoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'group',
      id: 'basic-left',
      weight: 55,
      views: ['basic-split-guide']
    },
    {
      type: 'group',
      id: 'basic-right',
      weight: 45,
      views: ['basic-split-preview']
    }
  ]
};
