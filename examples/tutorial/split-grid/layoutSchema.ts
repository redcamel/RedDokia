import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] 2×2 Multi-Split Grid: declare `{ type: 'col', children: [...] }` in `left` & `right` to split horizontally & vertically with a 4-way center (+) intersection.
 * [KO] 2×2 다중 분할 그리드: `left`와 `right`에 `{ type: 'col', children: [...] }`을 선언하여 좌·우 및 상·하 분할과 정중앙 십자(+) 동시 리사이즈를 구성합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  left: {
    type: 'col',
    children: [['top-left'], ['bottom-left']],
  },
  right: {
    type: 'col',
    children: [['top-right'], ['bottom-right']],
  },
};
