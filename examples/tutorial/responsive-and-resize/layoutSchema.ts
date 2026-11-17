import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] 3-Column responsive workspace (`leftTopEdgeBar`, `contents`, `rightTopEdgeBar`) with `responsiveCollapse` and live `onViewResize` pixel telemetry.
 * [KO] 화면이 좁아지면 사이드바가 자동 접히는 `responsiveCollapse`와 실시간 픽셀 크기를 수신하는 `onViewResize` 콜백을 시연합니다.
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
