import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step23LayoutSchema: RedDokiaLayoutSchema = {
  id: 'flt-root',
  type: 'row',
  children: [
    {
      id: 'flt-main-stage',
      centerStage: true,
      views: ['flt-workspace'],
      weight: 60
    },
    {
      id: 'flt-tool-dock',
      views: ['flt-inspector-a', 'flt-inspector-b'],
      weight: 40
    }
  ]
};
