import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] `{ center, right, rightBottom }` layout with the 120fps Resize Stream monitor in `center` and a 2-row right column.
 * [KO] `{ center, right, rightBottom }` 선언으로 좌측 실시간 리사이즈 모니터와 우측 상·하단 분할 구조를 구성합니다.
 */
export const step30LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] Real-time `onViewResize` pixel stream monitor
  // [KO] 실시간 `onViewResize` 픽셀 크기 스트림 모니터
  center: ['rsz-stream-monitor'],

  // [EN] Top-Right & Bottom-Right panels
  // [KO] 우측 상단 및 하단 패널
  right: ['rsz-a11y-top'],
  rightBottom: ['rsz-a11y-bottom'],
};
