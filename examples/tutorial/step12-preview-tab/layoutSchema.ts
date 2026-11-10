import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step12LayoutSchema: RedDokiaLayoutSchema = {
  id: 'prev-root',
  type: 'row',
  children: [
    {
      id: 'prev-explorer-group',
      views: ['prev-file-tree'],
      size: 250
    },
    {
      id: 'prev-editor-stage',
      centerStage: true,
      views: ['prev-pinned-readme', 'prev-file-a'],
      activeView: 'prev-file-a',
      weight: 750
    }
  ]
};
