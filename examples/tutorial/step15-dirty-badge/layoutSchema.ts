import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step15LayoutSchema: RedDokiaLayoutSchema = {
  id: 'dirty-root',
  type: 'row',
  children: [
    {
      id: 'dirty-editor-group',
      centerStage: true,
      views: ['dirty-doc', 'dirty-problems'],
      weight: 100
    }
  ]
};
