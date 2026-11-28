import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Two-column workspace pairing a responsive HiDPI `<canvas>` (`live-canvas`) with a live `geometry-monitor` panel.
 * [KO] 좌측 반응형 HiDPI `<canvas>`(`live-canvas`)와 우측 `geometry-monitor` 패널을 배치한 리사이즈·지오메트리 예제입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    children: [
      ['live-canvas'],
      { children: ['geometry-monitor'], size: 320 },
    ],
  },
};
