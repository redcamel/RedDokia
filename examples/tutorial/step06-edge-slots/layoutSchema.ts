import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step06LayoutSchema: RedDokiaLayoutSchema = {
  id: 'edge-root',
  type: 'row',
  children: [
    {
      id: 'edge-left-col',
      type: 'col',
      size: 230,
      children: [
        { id: 'edge-lt', edgeSlot: 'left-top', views: ['edge-explorer'], weight: 55 },
        { id: 'edge-lb', edgeSlot: 'left-bottom', views: ['edge-outline'], weight: 45 },
      ],
    },
    {
      id: 'edge-mid-col',
      type: 'col',
      centerStage: true,
      weight: 1000,
      children: [
        { id: 'edge-center', centerStage: true, views: ['edge-canvas'], weight: 68 },
        { id: 'edge-bot', edgeSlot: 'bottom', views: ['edge-terminal'], weight: 32 },
      ],
    },
    {
      id: 'edge-right-col',
      type: 'col',
      size: 230,
      children: [
        { id: 'edge-rt', edgeSlot: 'right-top', views: ['edge-props'], weight: 50 },
        { id: 'edge-rb', edgeSlot: 'right-bottom', views: ['edge-layers'], weight: 50 },
      ],
    },
  ],
};
