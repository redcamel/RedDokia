import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] 2-column split layout testing custom group header actions, tab context menus, and single-tab split duplication.
 * [KO] 그룹 헤더 커스텀 액션, 탭 우클릭 컨텍스트 메뉴 확장, 단일 탭 분할 복제를 테스트하는 2열 레이아웃입니다.
 */
export const step19LayoutSchema: RedDokiaLayoutSchema = {
  id: 'hcm-root',
  type: 'row',
  children: [
    {
      id: 'hcm-left',
      centerStage: true,
      // [EN] Left group with 2 tabs (`+ New Tab` action and right-click context menu)
      // [KO] 2개의 탭을 가진 좌측 그룹 (`+ New Tab` 버튼 및 우클릭 메뉴 테스트)
      views: ['hcm-task-1', 'hcm-task-2'],
      weight: 60,
    },
    {
      id: 'hcm-right',
      // [EN] Single-tab right group to test `onDuplicateView` when splitting
      // [KO] 단일 탭 분할 시 `onDuplicateView` 복제 동작을 테스트하는 우측 그룹
      views: ['hcm-logs'],
      weight: 40,
    },
  ],
};
