import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step16LayoutSchema: RedDokiaLayoutSchema = {
  id: 'guard-root',
  type: 'row',
  children: [
    {
      id: 'guard-stage',
      centerStage: true,
      views: ['guard-unsaved-doc', 'guard-clean-doc'],
      weight: 100
    }
  ]
};
