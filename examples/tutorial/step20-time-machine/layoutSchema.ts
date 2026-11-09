import type { RedDokiaLayoutSchema } from 'reddokia';

export const step20LayoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'group',
      id: 'tm-left-group',
      role: 'tool',
      edgeSlot: 'left-top',
      size: 220,
      views: ['tm-side-panel']
    },
    {
      type: 'group',
      id: 'tm-center-stage',
      role: 'document',
      centerStage: true,
      weight: 1,
      views: ['tm-guide-main', 'tm-draggable-doc'],
      activeView: 'tm-guide-main'
    }
  ]
};
