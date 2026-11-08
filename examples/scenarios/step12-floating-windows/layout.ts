import type { RedDokiaLayoutSchema } from '../../../src';

/**
 * Step 12: 플로팅 윈도우 (floatView · 8방향 리사이즈 · 다중 탭 병합)
 */
export const step12Layout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      id: 'group-float-guide',
      size: 560,
      centerStage: true,
      views: ['float-guide', 'float-candidate-1', 'float-candidate-2'],
      activeView: 'float-guide'
    },
    {
      id: 'group-float-side',
      size: 440,
      views: ['float-inspector']
    }
  ]
};
