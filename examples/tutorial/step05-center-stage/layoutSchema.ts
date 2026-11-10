import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step05LayoutSchema: RedDokiaLayoutSchema = {
  id: 'cs-root',
  type: 'row',
  children: [
    {
      id: 'cs-ephemeral-group',
      views: ['cs-tool-a', 'cs-tool-b'],
      size: 280,
    },
    {
      id: 'cs-main-stage',
      centerStage: true,
      views: ['cs-doc-1', 'cs-doc-2'],
      weight: 720,
    },
  ],
};
