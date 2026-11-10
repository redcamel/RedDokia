import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step08LayoutSchema: RedDokiaLayoutSchema = {
  id: 'hl-root',
  type: 'row',
  children: [
    {
      id: 'hl-interactive-group',
      views: ['hl-control-view', 'hl-extra-tab'],
      weight: 50,
    },
    {
      id: 'hl-kiosk-group',
      views: ['hl-kiosk-telemetry'],
      weight: 50,
      showHeader: false,
      locked: true,
    },
  ],
};
