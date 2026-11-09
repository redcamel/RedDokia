import type { RedDokiaLayoutSchema } from 'reddokia';

export const step17LayoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'group',
      id: 'popout-main-stage',
      role: 'document',
      centerStage: true,
      weight: 56,
      views: ['popout-guide-main'],
      activeView: 'popout-guide-main'
    },
    {
      type: 'group',
      id: 'popout-side-group',
      role: 'tool',
      weight: 44,
      views: ['popout-second-monitor-view', 'popout-companion-view'],
      activeView: 'popout-second-monitor-view'
    }
  ]
};
