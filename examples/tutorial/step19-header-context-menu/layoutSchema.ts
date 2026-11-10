import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const step19LayoutSchema: RedDokiaLayoutSchema = {
  id: 'hcm-root',
  type: 'row',
  children: [
    {
      id: 'hcm-left',
      centerStage: true,
      views: ['hcm-task-1', 'hcm-task-2'],
      weight: 60
    },
    {
      id: 'hcm-right',
      views: ['hcm-logs'],
      weight: 40
    }
  ]
};
