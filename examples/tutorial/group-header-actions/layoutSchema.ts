import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Two side-by-side groups, each hosting one tab, to compare global `groupActions` (left) vs per-view `viewSchema.groupActions` (right) at a glance.
 * [KO] 좌·우 2개 패널에 각각 1개씩 탭을 배치해 전역 `groupActions`(좌)와 개별 뷰 전용 `viewSchema.groupActions`(우)의 차이를 첫 화면에서 바로 비교합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    children: [['global-actions-tab'], ['per-view-actions-tab']],
  },
};
