import type { RedDokiaLayoutSchema } from 'reddokia';

export const step14LayoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'group',
      id: 'portal-group-left',
      weight: 58,
      views: ['keepalive-stateful-canvas', 'lazy-deferred-tab', 'eager-background-tab'],
      activeView: 'keepalive-stateful-canvas'
    },
    {
      type: 'group',
      id: 'portal-group-right',
      weight: 42,
      views: ['portal-drop-receiver'],
      activeView: 'portal-drop-receiver'
    }
  ]
};
