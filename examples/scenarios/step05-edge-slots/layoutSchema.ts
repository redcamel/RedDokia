import type { RedDokiaLayoutSchema } from 'reddokia';

export const step05LayoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'col',
      size: 230,
      minSize: 170,
      snap: true,
      children: [
        {
          type: 'group',
          id: 'edge-lt',
          role: 'tool',
          edgeSlot: 'left-top',
          weight: 55,
          views: ['slot-left-top']
        },
        {
          type: 'group',
          id: 'edge-lb',
          role: 'tool',
          edgeSlot: 'left-bottom',
          weight: 45,
          views: ['slot-left-bottom']
        }
      ]
    },
    {
      type: 'col',
      weight: 1,
      minSize: 300,
      children: [
        {
          type: 'group',
          id: 'edge-center',
          role: 'document',
          centerStage: true,
          weight: 70,
          views: ['edge-guide-center']
        },
        {
          type: 'group',
          id: 'edge-bottom',
          role: 'tool',
          edgeSlot: 'bottom',
          weight: 30,
          minSize: 110,
          snap: true,
          views: ['slot-bottom']
        }
      ]
    },
    {
      type: 'col',
      size: 240,
      minSize: 180,
      snap: true,
      children: [
        {
          type: 'group',
          id: 'edge-rt',
          role: 'tool',
          edgeSlot: 'right-top',
          weight: 55,
          views: ['slot-right-top']
        },
        {
          type: 'group',
          id: 'edge-rb',
          role: 'tool',
          edgeSlot: 'right-bottom',
          weight: 45,
          views: ['slot-right-bottom']
        }
      ]
    }
  ]
};
