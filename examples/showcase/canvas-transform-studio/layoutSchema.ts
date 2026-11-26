import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Showcase layout pairing a HiDPI `<canvas>` (`canvas-stage`) with a right-top `Transform Inspector` and right-bottom `Live Data` save/load monitor.
 * [KO] HiDPI 캔버스(`canvas-stage`), 우측 상단 `Transform Inspector`, 우측 하단 `Live Data` 저장·불러오기 패널을 배치한 쇼케이스 레이아웃입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: ['canvas-stage'],
  rightTopEdgeBar: {
    children: ['transform-inspector'],
    size: 310,
    minSize: 250,
  },
  rightBottomEdgeBar: {
    children: ['data-monitor'],
    size: 290,
    minSize: 220,
  },
};
