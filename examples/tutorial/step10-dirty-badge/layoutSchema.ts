import type { RedDokiaLayoutSchema } from 'reddokia';

export const step10LayoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'group',
      id: 'dirty-badge-stage',
      role: 'document',
      centerStage: true,
      weight: 1,
      views: ['dirty-badge-guide', 'dirty-editor-doc', 'badge-diagnostics-panel'],
      activeView: 'dirty-badge-guide'
    }
  ]
};
