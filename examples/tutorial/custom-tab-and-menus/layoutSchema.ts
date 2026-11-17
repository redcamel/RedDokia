import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Two-column workspace demonstrating custom right-click tab context menu items (`getTabContextMenuItems`) and live tab metadata updates (`updateView`).
 * [KO] 탭 우클릭 컨텍스트 메뉴 확장(`getTabContextMenuItems`)과 실시간 탭 메타데이터 갱신(`updateView`)을 시연하는 레이아웃입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: ['api-gateway', 'auth-worker'],
  rightTopEdgeBar: {
    children: ['runtime-logs'],
    size: 320,
  },
};
