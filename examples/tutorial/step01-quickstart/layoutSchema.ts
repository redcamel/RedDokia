import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step01LayoutSchema: RedDokiaLayoutSchema = {
  id: 'qs-root',
  type: 'row',
  children: [
    { id: 'qs-left', views: ['qs-welcome'], weight: 50 },
    { id: 'qs-right', views: ['qs-inspector'], weight: 50 },
  ],
};
