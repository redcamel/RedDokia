import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step02LayoutSchema: RedDokiaLayoutSchema = {
  id: 'basic-root',
  type: 'row',
  children: [
    { id: 'basic-left', views: ['split-alpha'], weight: 45 },
    {
      id: 'basic-right-col',
      type: 'col',
      weight: 55,
      children: [
        { id: 'basic-top', views: ['split-beta'], weight: 55 },
        { id: 'basic-bottom', views: ['split-gamma'], weight: 45 },
      ],
    },
  ],
};
