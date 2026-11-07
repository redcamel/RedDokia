import type { RedDokiaLayoutSchema } from 'reddokia';

export const STEP6_LAYOUT: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      views: ['dynamic-spawner-guide'],
      size: 460
    },
    {
      id: 'group-dynamic-editors',
      views: ['template-code-editor'],
      activeView: 'template-code-editor',
      size: 540
    }
  ]
};
