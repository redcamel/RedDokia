import type { RedDokiaLayoutSchema } from 'reddokia';

export const step21LayoutSchema: RedDokiaLayoutSchema = {
  id: 'dyn-root',
  type: 'row',
  children: [
    {
      id: 'dyn-launcher',
      views: ['dyn-spawner'],
      size: 260
    },
    {
      id: 'dyn-stage',
      centerStage: true,
      views: ['dyn-template'],
      weight: 740
    }
  ]
};
