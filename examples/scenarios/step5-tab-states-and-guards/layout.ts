import type { RedDokiaLayoutSchema } from 'reddokia';

export const STEP5_LAYOUT: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      views: ['tab-states-guide'],
      size: 460
    },
    {
      id: 'group-editor-tabs',
      views: ['doc-pinned', 'doc-dirty', 'doc-normal'],
      activeView: 'doc-dirty',
      size: 540
    }
  ]
};
