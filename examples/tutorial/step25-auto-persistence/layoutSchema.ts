import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step25LayoutSchema: RedDokiaLayoutSchema = {
  id: 'pers-root',
  type: 'row',
  children: [
    {
      id: 'pers-left',
      views: ['pers-sidebar'],
      size: 240
    },
    {
      id: 'pers-center',
      centerStage: true,
      views: ['pers-editor', 'pers-notes'],
      weight: 760
    }
  ]
};
