import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Two-group horizontal workspace for testing 5-zone Compass Docking and Root-Edge drop targets.
 * [KO] 5-Zone 나침반 도킹(Compass Docking)과 루트 외곽 분할(Root-Edge) 드롭을 테스트하기 위한 2그룹 수평 레이아웃입니다.
 */
export const step11LayoutSchema: RedDokiaLayoutSchema = {
  id: 'compass-root',
  // [EN] 50:50 horizontal split between source group and target group
  // [KO] 소스 그룹과 타겟 그룹 간의 50:50 수평 분할
  type: 'row',
  children: [
    {
      id: 'compass-group-alpha',
      centerStage: true,
      views: ['compass-tab-1', 'compass-tab-2', 'compass-tab-3'],
      weight: 50,
    },
    {
      id: 'compass-group-beta',
      views: ['compass-target-a', 'compass-target-b'],
      weight: 50,
    },
  ],
};
