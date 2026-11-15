import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] 2×2 Quadrant Grid: declare `{ left, leftBottom, right, rightBottom }` to form a 4-way center (+) intersection.
 * [KO] 2×2 4분할 그리드: `{ left, leftBottom, right, rightBottom }` 4줄만으로 정중앙 십자(+) 동시 리사이즈 교차점이 자동 생성됩니다.
 */
export const step03LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] Top-Left (NW) & Bottom-Left (SW)
  // [KO] 좌상단(NW) 및 좌하단(SW) 영역
  left: ['top-left'],
  leftBottom: ['bottom-left'],

  // [EN] Top-Right (NE) & Bottom-Right (SE)
  // [KO] 우상단(NE) 및 우하단(SE) 영역
  right: ['top-right'],
  rightBottom: ['bottom-right'],
};
