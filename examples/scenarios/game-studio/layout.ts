import type { RedDokiaLayoutSchema } from 'reddokia';

export const STUDIO_LAYOUT: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      edgeSlot: 'left-top',
      size: 230,
      views: ['scene-tree']
    },
    {
      type: 'col',
      size: 980,
      children: [
        {
          type: 'row',
          centerStage: true,
          size: 740,
          children: [
            { views: ['viewport-3d'], size: 620 },
            { views: ['shader-wgsl'], size: 380 }
          ]
        },
        {
          edgeSlot: 'bottom',
          size: 260,
          views: ['asset-drawer']
        }
      ]
    },
    {
      edgeSlot: 'right-top',
      size: 290,
      views: ['entity-inspector']
    }
  ]
};
