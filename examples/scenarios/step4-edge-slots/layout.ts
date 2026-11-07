import type { RedDokiaLayoutSchema } from 'reddokia';

export const STEP4_LAYOUT: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'col',
      size: 230,
      children: [
        { edgeSlot: 'left-top', views: ['tool-left-top'], size: 500 },
        { edgeSlot: 'left-bottom', views: ['tool-left-bottom'], size: 500 }
      ]
    },
    {
      type: 'col',
      size: 540,
      children: [
        { views: ['edge-guide'], size: 720 },
        { edgeSlot: 'bottom', views: ['tool-bottom'], size: 280 }
      ]
    },
    {
      type: 'col',
      size: 230,
      children: [
        { edgeSlot: 'right-top', views: ['tool-right-top'], size: 550 },
        { edgeSlot: 'right-bottom', views: ['tool-right-bottom'], size: 450 }
      ]
    }
  ]
};
