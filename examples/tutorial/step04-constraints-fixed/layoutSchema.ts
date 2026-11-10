import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step04LayoutSchema: RedDokiaLayoutSchema = {
  id: 'const-root',
  type: 'row',
  children: [
    {
      id: 'const-fixed-left',
      edgeSlot: 'left-top',
      views: ['const-fixed-nav'],
      size: 220,
      minSize: 170,
      maxSize: 320,
      fixed: true,
      snap: true,
    },
    {
      id: 'const-center',
      centerStage: true,
      views: ['const-flex-stage'],
      weight: 1000,
      minSize: 260,
    },
    {
      id: 'const-snap-right',
      edgeSlot: 'right-top',
      views: ['const-snap-inspector'],
      size: 240,
      minSize: 180,
      maxSize: 360,
      snap: true,
    },
  ],
};
