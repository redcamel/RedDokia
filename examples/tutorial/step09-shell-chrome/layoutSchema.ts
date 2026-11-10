import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step09LayoutSchema: RedDokiaLayoutSchema = {
  id: 'chrome-root',
  type: 'row',
  children: [
    { id: 'chrome-left', edgeSlot: 'left-top', views: ['chrome-nav'], size: 220 },
    { id: 'chrome-center', centerStage: true, views: ['chrome-editor'], weight: 1000 },
  ],
};
