import type { RedDokiaLayoutSchema } from 'reddokia';

export const step15Layout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'group',
      id: 'popout-main-stage',
      role: 'document',
      centerStage: true,
      weight: 58,
      views: ['popout-guide-main'],
      activeView: 'popout-guide-main'
    },
    {
      type: 'group',
      id: 'popout-side-group',
      role: 'tool',
      weight: 42,
      views: ['popout-second-monitor-view'],
      activeView: 'popout-second-monitor-view'
    }
  ]
};
