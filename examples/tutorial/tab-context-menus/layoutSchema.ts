import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Two side-by-side panels, each hosting one tab, to compare global `tabContextMenu` (left, append) vs per-view `viewSchema.tabContextMenu` (right, replace) at a glance.
 * [KO] 좌·우 2개 패널에 각각 1개씩 탭을 배치해 전역 `tabContextMenu`(좌측, append)와 개별 뷰 전용 `viewSchema.tabContextMenu`(우측, replace)의 차이를 바로 비교합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    children: [['global-menu-tab'], ['per-view-menu-tab']],
  },
};
