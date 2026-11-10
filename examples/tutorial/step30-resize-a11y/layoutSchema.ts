import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step30LayoutSchema: RedDokiaLayoutSchema = {
  id: 'rsz-root',
  type: 'row',
  children: [
    {
      id: 'rsz-left',
      centerStage: true,
      views: ['rsz-stream-monitor'],
      weight: 55
    },
    {
      id: 'rsz-right-col',
      type: 'col',
      weight: 45,
      children: [
        {
          id: 'rsz-top',
          views: ['rsz-a11y-top'],
          weight: 50
        },
        {
          id: 'rsz-bottom',
          views: ['rsz-a11y-bottom'],
          weight: 50
        }
      ]
    }
  ]
};
