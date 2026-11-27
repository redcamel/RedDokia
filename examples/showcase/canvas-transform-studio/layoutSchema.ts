import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Classic 3-column mini editor layout: left `History`, center `Canvas Stage`, right-top `Transform Inspector`, and right-bottom `Live Data`.
 * [KO] 좌측 `History`, 중앙 `Canvas Stage`, 우측 상단 `Transform Inspector`, 우측 하단 `Live Data`로 구성된 미니 그래픽 에디터 레이아웃입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  leftTopEdgeBar: {
    children: ['history-panel'],
    size: 240,
    minSize: 200,
  },
  contents: ['canvas-stage'],
  rightTopEdgeBar: {
    children: ['transform-inspector'],
    size: 300,
    minSize: 250,
  },
  rightBottomEdgeBar: {
    children: ['data-monitor'],
    size: 290,
    minSize: 220,
  },
};
