import type { RedDokiaLayoutSchema } from 'reddokia';

export const step16LayoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'group',
      id: 'tearoff-main-stage',
      role: 'document',
      centerStage: true,
      weight: 58,
      views: ['tearoff-guide'],
      activeView: 'tearoff-guide'
    },
    {
      type: 'group',
      id: 'tearoff-side-dock',
      role: 'tool',
      weight: 42,
      views: ['tearoff-floating-candidate-a', 'tearoff-floating-candidate-b'],
      activeView: 'tearoff-floating-candidate-a'
    }
  ]
};
