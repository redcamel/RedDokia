import type { RedDokiaLayoutSchema } from 'reddokia';

export const step13LayoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'group',
      id: 'custom-tab-group-main',
      role: 'document',
      centerStage: true,
      weight: 60,
      views: ['custom-tab-guide', 'custom-build-pipeline'],
      activeView: 'custom-tab-guide'
    },
    {
      type: 'group',
      id: 'custom-tab-group-side',
      role: 'tool',
      weight: 40,
      views: ['custom-metrics-panel'],
      activeView: 'custom-metrics-panel'
    }
  ]
};
