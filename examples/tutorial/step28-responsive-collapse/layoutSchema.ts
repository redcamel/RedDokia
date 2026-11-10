import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step28LayoutSchema: RedDokiaLayoutSchema = {
  id: 'resp-root',
  type: 'row',
  children: [
    {
      id: 'resp-left',
      edgeSlot: 'left-top',
      views: ['resp-left-view'],
      size: 210
    },
    {
      id: 'resp-mid-col',
      type: 'col',
      centerStage: true,
      weight: 1000,
      children: [
        {
          id: 'resp-center',
          centerStage: true,
          views: ['resp-center-view'],
          weight: 70
        },
        {
          id: 'resp-bottom',
          edgeSlot: 'bottom',
          views: ['resp-bottom-view'],
          weight: 30
        }
      ]
    },
    {
      id: 'resp-right',
      edgeSlot: 'right-top',
      views: ['resp-right-view'],
      size: 210
    }
  ]
};
