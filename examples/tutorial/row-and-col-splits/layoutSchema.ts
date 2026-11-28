import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Nested `row` & `col` splits inside `contents`:
 * [EN] - Left branch: `{ type: 'col', children: [['top-left'], ['bottom-left']] }` (vertical top-to-bottom split)
 * [EN] - Right branch: `{ type: 'row', children: [['right-a'], ['right-b']] }` (horizontal left-to-right split)
 * [KO] `contents` 내부에 `type: 'col'`(수직 분할)과 `type: 'row'`(수평 분할)을 중첩 선언해 다중 분할 그리드를 구성합니다.
 * [KO] - 좌측: `{ type: 'col', children: [['top-left'], ['bottom-left']] }` (위아래 분할)
 * [KO] - 우측: `{ type: 'row', children: [['right-a'], ['right-b']] }` (좌우 분할)
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    children: [
      {
        // [EN] Nested vertical split (`col`): stacks `top-left` above `bottom-left`
        // [KO] 수직 중첩 분할(`col`): `top-left`와 `bottom-left`를 위아래로 배치
        type: 'col',
        children: [['top-left'], ['bottom-left']],
      },
      {
        // [EN] Nested horizontal split (`row`): places `right-a` beside `right-b`
        // [KO] 수평 중첩 분할(`row`): `right-a`와 `right-b`를 좌우로 배치
        type: 'row',
        children: [['right-a'], ['right-b']],
      },
    ],
  },
};
