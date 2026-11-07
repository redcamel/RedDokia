import type { RedDokiaLayoutSchema } from 'reddokia';

export const STEP7_LAYOUT: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      views: ['custom-slots-guide'],
      size: 470
    },
    {
      id: 'group-custom-slots',
      views: ['demo-script-1', 'demo-script-2'],
      activeView: 'demo-script-1',
      size: 530
    }
  ]
};
