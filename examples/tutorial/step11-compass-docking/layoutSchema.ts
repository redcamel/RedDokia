import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step11LayoutSchema: RedDokiaLayoutSchema = {
  id: 'compass-root',
  type: 'row',
  children: [
    {
      id: 'compass-group-alpha',
      centerStage: true,
      views: ['compass-tab-1', 'compass-tab-2', 'compass-tab-3'],
      weight: 50
    },
    {
      id: 'compass-group-beta',
      views: ['compass-target-a', 'compass-target-b'],
      weight: 50
    }
  ]
};
