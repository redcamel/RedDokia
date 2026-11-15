import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] `{ center, right }` split layout testing custom group header actions, tab context menus, and single-tab split duplication.
 * [KO] 그룹 헤더 우측 커스텀 액션 버튼, 탭 우클릭 메뉴 확장, 단일 탭 분할 복제를 테스트하는 좌·우 레이아웃입니다.
 */
export const step19LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] Center group with 2 tabs (`+ New Tab` action and right-click context menu)
  // [KO] 2개의 탭을 가진 중앙 그룹 (`+ New Tab` 버튼 및 우클릭 메뉴 테스트)
  center: ['hcm-task-1', 'hcm-task-2'],

  // [EN] Single-tab right group to test `onDuplicateView` when splitting
  // [KO] 단일 탭 분할 시 `onDuplicateView` 복제 동작을 테스트하는 우측 그룹
  right: ['hcm-logs'],
};
