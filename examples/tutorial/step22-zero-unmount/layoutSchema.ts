import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step22LayoutSchema: RedDokiaLayoutSchema = {
  id: 'zu-root',
  type: 'row',
  children: [
    {
      id: 'zu-left-group',
      centerStage: true,
      views: ['zu-keepalive-canvas', 'zu-lazy-probe', 'zu-eager-probe'],
      activeView: 'zu-keepalive-canvas',
      weight: 58
    },
    {
      id: 'zu-right-group',
      views: ['zu-drop-target'],
      weight: 42
    }
  ]
};
