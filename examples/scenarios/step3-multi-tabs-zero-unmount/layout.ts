import type { RedDokiaLayoutSchema } from 'reddokia';

export const STEP3_LAYOUT: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      views: ['zero-unmount-guide'],
      size: 460
    },
    {
      id: 'group-multi-tabs',
      views: ['state-tab-a', 'state-tab-b', 'state-tab-c'],
      activeView: 'state-tab-a',
      size: 540
    }
  ]
};
