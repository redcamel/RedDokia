import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Two contrasting tabs in one group to compare global `groupActions` (Tab 1) vs per-view `viewSchema.groupActions` (Tab 2).
 * [KO] 하나의 그룹에 2개 탭을 배치해 전역 `groupActions`(탭 1)와 개별 뷰 전용 `viewSchema.groupActions`(탭 2)가 활성 탭 전환 시 즉시 교체되는 동작을 비교합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: ['global-actions-tab', 'per-view-actions-tab'],
};
