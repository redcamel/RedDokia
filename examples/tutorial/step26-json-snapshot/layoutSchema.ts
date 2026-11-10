import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step26LayoutSchema: RedDokiaLayoutSchema = {
  id: 'snap-root',
  type: 'row',
  children: [
    {
      id: 'snap-left',
      centerStage: true,
      views: ['snap-serializer'],
      weight: 58
    },
    {
      id: 'snap-right',
      views: ['snap-sandbox-a', 'snap-sandbox-b'],
      weight: 42
    }
  ]
};
