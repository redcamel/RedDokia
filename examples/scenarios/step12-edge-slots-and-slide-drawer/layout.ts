import type { RedDokiaLayoutSchema } from 'reddokia';

export const step12Layout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'col',
      size: 240,
      minSize: 180,
      snap: true,
      children: [
        {
          type: 'group',
          id: 'drawer-slot-lt',
          role: 'tool',
          edgeSlot: 'left-top',
          weight: 55,
          views: ['slot-view-lt']
        },
        {
          type: 'group',
          id: 'drawer-slot-lb',
          role: 'tool',
          edgeSlot: 'left-bottom',
          weight: 45,
          views: ['slot-view-lb']
        }
      ]
    },
    {
      type: 'col',
      weight: 1,
      minSize: 320,
      children: [
        {
          type: 'group',
          id: 'drawer-center-stage',
          role: 'document',
          centerStage: true,
          weight: 70,
          views: ['drawer-guide-center']
        },
        {
          type: 'group',
          id: 'drawer-slot-bottom',
          role: 'tool',
          edgeSlot: 'bottom',
          weight: 30,
          minSize: 120,
          snap: true,
          views: ['slot-view-bottom']
        }
      ]
    },
    {
      type: 'col',
      size: 260,
      minSize: 190,
      snap: true,
      children: [
        {
          type: 'group',
          id: 'drawer-slot-rt',
          role: 'tool',
          edgeSlot: 'right-top',
          weight: 55,
          views: ['slot-view-rt']
        },
        {
          type: 'group',
          id: 'drawer-slot-rb',
          role: 'tool',
          edgeSlot: 'right-bottom',
          weight: 45,
          views: ['slot-view-rb']
        }
      ]
    }
  ]
};
