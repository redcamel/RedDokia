import type { RedDokiaLayoutSchema } from 'reddokia';

export const step13Layout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'group',
      id: 'resp-left',
      role: 'tool',
      edgeSlot: 'left-top',
      size: 210,
      minSize: 160,
      snap: true,
      views: ['resp-view-left']
    },
    {
      type: 'col',
      weight: 1,
      minSize: 280,
      children: [
        {
          type: 'group',
          id: 'resp-center',
          role: 'document',
          centerStage: true,
          weight: 70,
          views: ['resp-guide-center', 'resp-extra-doc'],
          activeView: 'resp-guide-center'
        },
        {
          type: 'group',
          id: 'resp-bottom',
          role: 'tool',
          edgeSlot: 'bottom',
          weight: 30,
          minSize: 110,
          snap: true,
          views: ['resp-view-bottom']
        }
      ]
    },
    {
      type: 'group',
      id: 'resp-right',
      role: 'tool',
      edgeSlot: 'right-top',
      size: 220,
      minSize: 170,
      snap: true,
      views: ['resp-view-right']
    }
  ]
};
