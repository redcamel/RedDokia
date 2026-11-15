import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Split the left column and right top/bottom stack using `{ left, right, rightBottom }`.
 * [KO] `{ left, right, rightBottom }` 선언만으로 좌측 패널과 우측 상·하단 3분할 구조를 구성합니다.
 */
export const step02LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] Left panel
  // [KO] 왼쪽 영역 패널
  left: ['split-alpha'],

  // [EN] Top-Right panel
  // [KO] 우측 상단 패널
  right: ['split-beta'],

  // [EN] Bottom-Right panel
  // [KO] 우측 하단 패널
  rightBottom: ['split-gamma'],
};
