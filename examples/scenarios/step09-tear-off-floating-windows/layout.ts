import type { RedDokiaLayoutSchema } from 'reddokia';

export const step09Layout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'group',
      id: 'tearoff-main-stage',
      role: 'document',
      centerStage: true,
      weight: 60,
      views: ['tearoff-guide', 'tearoff-floating-candidate-a', 'tearoff-floating-candidate-b'],
      activeView: 'tearoff-guide'
    },
    {
      type: 'group',
      id: 'tearoff-side-dock',
      role: 'tool',
      weight: 40,
      views: ['tearoff-inspector'],
      activeView: 'tearoff-inspector'
    }
  ]
};
