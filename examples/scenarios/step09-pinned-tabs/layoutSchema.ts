import type { RedDokiaLayoutSchema } from 'reddokia';

export const step09LayoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'group',
      id: 'pinned-group-main',
      role: 'document',
      centerStage: true,
      weight: 1,
      views: [
        'pinned-home-tab',
        'pinned-config-tab',
        'normal-closable-tab-1',
        'normal-closable-tab-2',
        'normal-closable-tab-3',
        'normal-closable-tab-4'
      ],
      activeView: 'pinned-home-tab'
    }
  ]
};
