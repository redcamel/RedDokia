import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Two-zone showcase layout pairing a live rotating HiDPI `<canvas>` (`canvas-stage`) with a real-time transform inspector (`transform-inspector`).
 * [KO] 회전하는 사각형 캔버스(`canvas-stage`)와 실시간 트랜스폼 인스펙터(`transform-inspector`)를 배치한 쇼케이스 레이아웃입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: ['canvas-stage'],
  rightTopEdgeBar: {
    children: ['transform-inspector'],
    size: 300,
    minSize: 240,
  },
};
