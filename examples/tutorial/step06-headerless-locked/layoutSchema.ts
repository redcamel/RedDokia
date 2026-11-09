import type { RedDokiaLayoutSchema } from 'reddokia';

export const step06LayoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'group',
      id: 'headerless-guide-group',
      weight: 55,
      views: ['headerless-locked-guide']
    },
    {
      type: 'group',
      id: 'kiosk-widget-group',
      weight: 45,
      showHeader: false,
      locked: true,
      views: ['kiosk-canvas-widget']
    }
  ]
};
