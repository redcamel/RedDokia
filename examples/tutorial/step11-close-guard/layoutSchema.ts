import type { RedDokiaLayoutSchema } from 'reddokia';

export const step11LayoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'group',
      id: 'guard-main-group',
      role: 'document',
      centerStage: true,
      weight: 1,
      views: ['guard-guide-tab', 'guard-unsaved-shader'],
      activeView: 'guard-guide-tab'
    }
  ]
};
