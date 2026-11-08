import type { RedDokiaLayoutSchema } from 'reddokia';

export const step13Layout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'group',
      id: 'dynamic-spawner-stage',
      role: 'document',
      centerStage: true,
      weight: 1,
      views: ['dynamic-spawner-guide'],
      activeView: 'dynamic-spawner-guide'
    }
  ]
};
