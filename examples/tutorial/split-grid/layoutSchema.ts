import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Multi-Split Grid: declare `type: 'col'` in `left` (vertical split) and `type: 'row'` in `right` (horizontal split).
 * [KO] 다중 분할 그리드: `left`에는 `type: 'col'`(수직 분할), `right`에는 `type: 'row'`(수평 분할)을 선언해 다중 분할 그리드를 구성합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    type: 'row',
    children: [
      {
        type: 'col',
        children: [['top-left'], ['bottom-left']],
      },
      {
        type: 'row',
        children: [['top-right'], ['bottom-right']],
      },
    ],
  },
};
