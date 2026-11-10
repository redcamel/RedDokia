import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step24LayoutSchema: RedDokiaLayoutSchema = {
  id: 'pop-root',
  type: 'row',
  children: [
    {
      id: 'pop-main-stage',
      centerStage: true,
      views: ['pop-control'],
      weight: 58
    },
    {
      id: 'pop-side-group',
      views: ['pop-monitor-a', 'pop-monitor-b'],
      weight: 42
    }
  ]
};
