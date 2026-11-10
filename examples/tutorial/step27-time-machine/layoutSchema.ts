import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step27LayoutSchema: RedDokiaLayoutSchema = {
  id: 'tm-root',
  type: 'row',
  children: [
    {
      id: 'tm-left',
      edgeSlot: 'left-top',
      views: ['tm-sidebar'],
      size: 230
    },
    {
      id: 'tm-center',
      centerStage: true,
      views: ['tm-main', 'tm-doc-b'],
      weight: 770
    }
  ]
};
