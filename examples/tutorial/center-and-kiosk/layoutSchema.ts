import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Compare a normal `left` group, a protected `center` editor (`renderEmptyCenter`), and a headerless locked `right` preview (`showHeader: false`, `locked: true`).
 * [KO] 탭을 모두 닫으면 접히는 `left` 그룹, 빈 화면에서도 유지되는 `center` 영역(`renderEmptyCenter`), 탭 바를 숨기고 잠근 `right` 고정 뷰포트(`showHeader: false`, `locked: true`)를 비교합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  leftTopEdgeBar: {
    views: ['scratchpad'],
    size: 220,
  },
  contents: ['main-doc', 'readme-doc'],
  rightTopEdgeBar: {
    views: ['live-preview'],
    size: 260,
    showHeader: false,
    locked: true,
  },
};
