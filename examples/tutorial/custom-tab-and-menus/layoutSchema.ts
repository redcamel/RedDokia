import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Two-column workspace demonstrating custom tab chrome (`renderTab`), group header buttons (`renderGroupHeaderActions`), and right-click menu items (`getTabContextMenuItems`).
 * [KO] 커스텀 탭 렌더러(`renderTab`), 그룹 헤더 우측 버튼(`renderGroupHeaderActions`), 탭 우클릭 메뉴 확장(`getTabContextMenuItems`)을 시연하는 레이아웃입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: ['api-gateway', 'auth-worker'],
  rightTopEdgeBar: {
    children: ['runtime-logs'],
    size: 320,
  },
};
