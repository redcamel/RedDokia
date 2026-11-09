import type { RedDokiaLayoutSchema } from 'reddokia';

export const step07LayoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'group',
      id: 'compass-group-alpha',
      weight: 55,
      views: ['compass-main-guide', 'compass-tab-2', 'compass-tab-3'],
      activeView: 'compass-main-guide'
    },
    {
      type: 'group',
      id: 'compass-group-beta',
      weight: 45,
      views: ['compass-target-a', 'compass-target-b'],
      activeView: 'compass-target-a'
    }
  ]
};
