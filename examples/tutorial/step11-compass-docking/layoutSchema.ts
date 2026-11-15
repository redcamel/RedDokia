import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Two-group workspace (`center` and `right`) for testing 5-Zone Compass Docking and group swapping.
 * [KO] 5-Zone 도킹 나침반(Compass HUD)과 그룹 1:1 맞교환(`swapGroups`)을 테스트하는 좌·우 2그룹 레이아웃입니다.
 */
export const step11LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] Left/Center source group with 3 draggable tabs
  // [KO] 드래그할 3개의 탭을 담은 중앙(좌측) 그룹
  center: {
    views: ['compass-tab-1', 'compass-tab-2', 'compass-tab-3'],
    size: 500,
  },

  // [EN] Right target group for 5-Zone Compass drops and group swap
  // [KO] 5-Zone 나침반 드롭 및 그룹 스왑 대상인 우측 그룹
  right: {
    views: ['compass-target-a', 'compass-target-b'],
    size: 500,
  },
};
