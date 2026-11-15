import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Flat 5-Zone IDE layout shorthand (`left`, `leftBottom`, `center`, `right`, `rightBottom`, `bottom`).
 * [KO] 평면 5-영역 축약 문법으로 좌·우 상하단 및 하단 외곽 슬롯(`EdgeBar`)을 한 번에 구성합니다.
 */
export const step06LayoutSchema: RedDokiaLayoutSchema = {
  left: ['edge-explorer'],
  leftBottom: ['edge-outline'],
  center: ['edge-canvas'],
  right: ['edge-props'],
  rightBottom: ['edge-layers'],
  bottom: ['edge-terminal'],
};
