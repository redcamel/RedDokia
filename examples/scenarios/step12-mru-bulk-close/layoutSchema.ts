import type { RedDokiaLayoutSchema } from 'reddokia';

export const step12LayoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'group',
      id: 'mru-bulk-group',
      role: 'document',
      centerStage: true,
      weight: 1,
      views: [
        'mru-bulk-guide',
        'mru-saved-doc-1',
        'mru-dirty-doc-2',
        'mru-saved-doc-3',
        'mru-saved-doc-4'
      ],
      activeView: 'mru-bulk-guide'
    }
  ]
};
