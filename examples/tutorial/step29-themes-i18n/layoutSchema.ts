import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step29LayoutSchema: RedDokiaLayoutSchema = {
  id: 'thm-root',
  type: 'row',
  children: [
    {
      id: 'thm-main',
      centerStage: true,
      views: ['thm-switcher'],
      weight: 60
    },
    {
      id: 'thm-preview',
      views: ['thm-inspector'],
      weight: 40
    }
  ]
};
