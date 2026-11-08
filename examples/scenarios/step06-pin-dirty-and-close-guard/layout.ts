import type { RedDokiaLayoutSchema } from 'reddokia';

export const step06Layout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'group',
      id: 'guard-main-group',
      role: 'document',
      centerStage: true,
      weight: 1,
      views: [
        'guard-pinned-dashboard',
        'guard-unsaved-shader',
        'guard-overflow-1',
        'guard-overflow-2',
        'guard-overflow-3'
      ],
      activeView: 'guard-pinned-dashboard'
    }
  ]
};
