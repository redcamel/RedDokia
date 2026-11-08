import type { RedDokiaLayoutSchema } from 'reddokia';

export const step14Layout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'group',
      id: 'theme-main-stage',
      role: 'document',
      centerStage: true,
      weight: 62,
      views: ['theme-a11y-snapshot-guide']
    },
    {
      type: 'group',
      id: 'theme-telemetry-side',
      role: 'tool',
      weight: 38,
      views: ['resize-telemetry-view']
    }
  ]
};
