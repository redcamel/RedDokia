import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step07LayoutSchema: RedDokiaLayoutSchema = {
  id: 'drawer-root',
  type: 'row',
  children: [
    { id: 'drawer-left', edgeSlot: 'left-top', views: ['drawer-assets'], size: 260 },
    { id: 'drawer-center', centerStage: true, views: ['drawer-viewport'], weight: 1000 },
    { id: 'drawer-right', edgeSlot: 'right-top', views: ['drawer-copilot'], size: 300 },
  ],
};
