import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step14LayoutSchema: RedDokiaLayoutSchema = {
  id: 'pin-root',
  type: 'row',
  children: [
    {
      id: 'pin-main-group',
      centerStage: true,
      views: [
        'pin-home',
        'pin-metrics',
        'pin-tab-1',
        'pin-tab-2',
        'pin-tab-3',
        'pin-tab-4',
        'pin-tab-5',
        'pin-tab-6'
      ],
      weight: 100
    }
  ]
};
