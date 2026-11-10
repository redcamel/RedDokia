import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step20LayoutSchema: RedDokiaLayoutSchema = {
  id: 'ext-root',
  type: 'row',
  children: [
    {
      id: 'ext-left',
      views: ['ext-nav'],
      weight: 30
    },
    {
      id: 'ext-center',
      centerStage: true,
      views: ['ext-editor'],
      weight: 40
    },
    {
      id: 'ext-right',
      views: ['ext-preview'],
      weight: 30
    }
  ]
};
