import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] 6-Zone IDE layout (`left`, `leftBottom`, `center`, `right`, `rightBottom`, `bottom`) automatically wired to EdgeBar toggle rails.
 * [KO] `{ left, leftBottom, center, right, rightBottom, bottom }` 선언만으로 좌·우·하단 사이드바와 외곽 토글 바(`EdgeBar`)가 자동 연결됩니다.
 */
export const step06LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] Left top & bottom sidebars
  // [KO] 좌측 상단 및 하단 사이드바
  left: ['edge-explorer'],
  leftBottom: ['edge-outline'],

  // [EN] Main center stage
  // [KO] 중앙 메인 작업 영역
  center: ['edge-canvas'],

  // [EN] Right top & bottom sidebars
  // [KO] 우측 상단 및 하단 사이드바
  right: ['edge-props'],
  rightBottom: ['edge-layers'],

  // [EN] Bottom panel
  // [KO] 하단 터미널/출력 영역
  bottom: ['edge-terminal'],
};
