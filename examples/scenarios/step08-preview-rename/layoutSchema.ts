import type { RedDokiaLayoutSchema } from 'reddokia';

export const step08LayoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'group',
      id: 'preview-explorer-left',
      role: 'tool',
      size: 250,
      minSize: 190,
      views: ['preview-file-list']
    },
    {
      type: 'group',
      id: 'preview-doc-stage',
      role: 'document',
      centerStage: true,
      weight: 1,
      views: ['preview-main-guide', 'preview-sample-item'],
      activeView: 'preview-main-guide'
    }
  ]
};
