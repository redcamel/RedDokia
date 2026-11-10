import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step18LayoutSchema: RedDokiaLayoutSchema = {
  id: 'ctab-root',
  type: 'row',
  children: [
    {
      id: 'ctab-stage',
      centerStage: true,
      views: ['ctab-api', 'ctab-worker', 'ctab-db'],
      weight: 100
    }
  ]
};
