import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Two-column workspace pairing a HiDPI `<canvas>` (`live-canvas`) and sibling `notes` tab with a live `resize-log` panel.
 * [KO] HiDPI `<canvas>`(`live-canvas`)·형제 `notes` 탭과 우측 `resize-log` 패널을 배치한 리사이즈/가시성 라이프사이클 예제입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    children: [
      { children: ['live-canvas', 'notes'], activeViewId: 'live-canvas' },
      { children: ['resize-log'], size: 320 },
    ],
  },
};
