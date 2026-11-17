import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Multi-Split Grid inside `contents`: nest `type: 'col'` (vertical split) and `type: 'row'` (horizontal split) inside `children`.
 * [KO] 다중 분할 그리드: `contents` 내부에 `type: 'col'`(수직 분할)과 `type: 'row'`(수평 분할)을 중첩 선언해 다중 그리드를 구성합니다.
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
