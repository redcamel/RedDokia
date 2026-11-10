import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step03LayoutSchema: RedDokiaLayoutSchema = {
  id: 'quad-root',
  type: 'row',
  children: [
    {
      id: 'quad-left-col',
      type: 'col',
      weight: 50,
      children: [
        { id: 'quad-nw', views: ['quad-view-nw'], weight: 50 },
        { id: 'quad-sw', views: ['quad-view-sw'], weight: 50 },
      ],
    },
    {
      id: 'quad-right-col',
      type: 'col',
      weight: 50,
      children: [
        { id: 'quad-ne', views: ['quad-view-ne'], weight: 50 },
        { id: 'quad-se', views: ['quad-view-se'], weight: 50 },
      ],
    },
  ],
};
