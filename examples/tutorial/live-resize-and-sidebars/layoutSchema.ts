import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] 3-Column responsive workspace (`leftTopEdgeBar`, `contents`, `rightTopEdgeBar`) with `toggleSidePanel` and live `onViewResize` pixel telemetry.
 * [KO] 사이드 패널을 제어하는 `toggleSidePanel`과 실시간 픽셀 크기를 수신하는 `onViewResize` 콜백을 시연합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  leftTopEdgeBar: {
    children: ['left-sidebar'],
    size: 220,
  },
  contents: ['resize-viewport'],
  rightTopEdgeBar: {
    children: ['right-inspector'],
    size: 240,
  },
};
