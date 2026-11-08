import type { RedDokiaLayoutSchema } from 'reddokia';

export const step20Layout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'group',
      id: 'snap-json-main',
      role: 'document',
      centerStage: true,
      weight: 60,
      views: ['resize-snapshot-guide']
    },
    {
      type: 'group',
      id: 'snap-json-side',
      role: 'tool',
      weight: 40,
      views: ['resize-telemetry-view']
    }
  ]
};
