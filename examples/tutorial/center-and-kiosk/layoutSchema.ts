import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Compare a normal `leftTopEdgeBar` group, a protected `contents` editor (`renderEmptyContents`), and a headerless locked `rightTopEdgeBar` preview (`showHeader: false`, `locked: true`).
 * [KO] 탭을 모두 닫으면 접히는 `leftTopEdgeBar` 그룹, 빈 화면에서도 유지되는 `contents` 영역(`renderEmptyContents`), 탭 바를 숨기고 잠근 `rightTopEdgeBar` 고정 뷰포트(`showHeader: false`, `locked: true`)를 비교합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  leftTopEdgeBar: {
    children: ['scratchpad'],
    size: 220,
  },
  contents: ['main-doc', 'readme-doc'],
  rightTopEdgeBar: {
    children: ['live-preview'],
    size: 260,
    showHeader: false,
    locked: true,
  },
};
