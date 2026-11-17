import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Two-column workspace demonstrating group header buttons (`renderGroupHeaderActions`), right-click menu items (`getTabContextMenuItems`), and view duplication (`onDuplicateView`).
 * [KO] 그룹 헤더 우측 버튼(`renderGroupHeaderActions`), 탭 우클릭 메뉴 확장(`getTabContextMenuItems`), 뷰 복제(`onDuplicateView`)를 시연하는 레이아웃입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: ['api-gateway', 'auth-worker'],
  rightTopEdgeBar: {
    children: ['runtime-logs'],
    size: 320,
  },
};
