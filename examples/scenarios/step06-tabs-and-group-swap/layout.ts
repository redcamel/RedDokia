import type { RedDokiaLayoutSchema } from '../../../src';

/**
 * Step 06: 다중 탭 드래그 & 그룹 통째 스왑 (swapGroups)
 */
export const step06Layout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      id: 'group-alpha',
      size: 550,
      centerStage: true,
      views: ['alpha-1', 'alpha-2', 'alpha-3'],
      activeView: 'alpha-1'
    },
    {
      id: 'group-beta',
      size: 450,
      views: ['beta-1', 'beta-2'],
      activeView: 'beta-1'
    }
  ]
};
