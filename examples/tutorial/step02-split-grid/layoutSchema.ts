import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] 2×2 Multi-Split Grid: declare `{ left, leftBottom, right, rightBottom }` to split horizontally & vertically with a 4-way center (+) intersection.
 * [KO] 2×2 다중 분할 그리드: `{ left, leftBottom, right, rightBottom }` 선언으로 좌·우 및 상·하 분할과 정중앙 십자(+) 동시 리사이즈를 구성합니다.
 */
export const step02LayoutSchema: RedDokiaLayoutSchema = {
  left: ['top-left'],
  leftBottom: ['bottom-left'],
  right: ['top-right'],
  rightBottom: ['bottom-right'],
};
