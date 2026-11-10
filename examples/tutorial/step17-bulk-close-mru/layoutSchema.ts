import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step17LayoutSchema: RedDokiaLayoutSchema = {
  id: 'mru-root',
  type: 'row',
  children: [
    {
      id: 'mru-group',
      centerStage: true,
      views: ['mru-pinned', 'mru-tab-a', 'mru-tab-b', 'mru-dirty-c', 'mru-tab-d'],
      activeView: 'mru-tab-b',
      weight: 100
    }
  ]
};
