import type { RedDokiaLayoutSchema } from 'reddokia';

export const step03LayoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'group',
      id: 'snap-sidebar-left',
      role: 'tool',
      edgeSlot: 'left-top',
      size: 240,
      minSize: 180,
      maxSize: 340,
      snap: true,
      views: ['snap-left-panel']
    },
    {
      type: 'group',
      id: 'constraint-center',
      role: 'document',
      centerStage: true,
      weight: 1,
      minSize: 280,
      views: ['constraint-guide-center']
    },
    {
      type: 'group',
      id: 'cascade-right',
      role: 'tool',
      edgeSlot: 'right-top',
      size: 260,
      minSize: 190,
      snap: true,
      views: ['cascade-right-panel']
    }
  ]
};
