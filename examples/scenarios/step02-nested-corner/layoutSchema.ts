import type { RedDokiaLayoutSchema } from 'reddokia';

export const step02LayoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'col',
      weight: 50,
      children: [
        {
          type: 'group',
          id: 'grid-quad-tl',
          weight: 55,
          views: ['quad-guide-tl']
        },
        {
          type: 'group',
          id: 'grid-quad-bl',
          weight: 45,
          views: ['quad-panel-bl']
        }
      ]
    },
    {
      type: 'col',
      weight: 50,
      children: [
        {
          type: 'group',
          id: 'grid-quad-tr',
          weight: 45,
          views: ['quad-panel-tr']
        },
        {
          type: 'group',
          id: 'grid-quad-br',
          weight: 55,
          views: ['quad-panel-br']
        }
      ]
    }
  ]
};
