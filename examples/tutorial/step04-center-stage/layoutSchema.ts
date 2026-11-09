import type { RedDokiaLayoutSchema } from 'reddokia';

export const step04LayoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'group',
      id: 'ephemeral-tool-left',
      role: 'tool',
      size: 240,
      views: ['ephemeral-tool-1', 'ephemeral-tool-2']
    },
    {
      type: 'group',
      id: 'protected-center-stage',
      role: 'document',
      centerStage: true,
      weight: 1,
      views: ['stage-doc-main', 'stage-doc-sub']
    }
  ]
};
