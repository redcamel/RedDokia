import type { RedDokiaLayoutSchema } from 'reddokia';

export const STEP2_LAYOUT: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      views: ['cell-top-left'],
      size: 240,
      minSize: 150,
      snap: true
    },
    {
      type: 'col',
      size: 760,
      children: [
        {
          type: 'row',
          size: 650,
          children: [
            { views: ['nested-guide'], size: 620 },
            { views: ['cell-top-right'], size: 380, minSize: 180, snap: true }
          ]
        },
        {
          views: ['cell-bottom'],
          size: 350,
          minSize: 130,
          snap: true
        }
      ]
    }
  ]
};
