import type { RedDokiaLayoutSchema } from 'reddokia';

export const step13LayoutSchema: RedDokiaLayoutSchema = {
  id: 'ren-root',
  type: 'row',
  children: [
    {
      id: 'ren-stage',
      centerStage: true,
      views: ['ren-shader-a', 'ren-shader-b', 'ren-locked-config'],
      weight: 100
    }
  ]
};
