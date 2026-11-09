import type { RedDokiaLayoutSchema } from 'reddokia';

export const step21LayoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'group',
      id: 'css-theme-side',
      role: 'tool',
      edgeSlot: 'left-top',
      size: 220,
      views: ['css-theme-preview-side']
    },
    {
      type: 'group',
      id: 'css-theme-stage',
      role: 'document',
      centerStage: true,
      weight: 1,
      views: ['css-theme-guide']
    }
  ]
};
