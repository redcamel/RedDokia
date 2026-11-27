import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Nested `row` & `col` splits inside `contents`:
 // [EN] Vertical (top-to-bottom) nested split branch
 // [KO] 위아래 수직 분할(`col`) 브랜치
 * [EN] - Left branch: `{ type: 'col', children: [['top-left'], ['bottom-left']] }` (vertical top-to-bottom split)
 // [EN] Horizontal (left-to-right) nested split branch
 // [KO] 좌우 수평 분할(`row`) 브랜치
 * [EN] - Right branch: `{ type: 'row', children: [['right-a'], ['right-b']] }` (horizontal left-to-right split)
 * [KO] `contents` 내부에 `type: 'col'`(수직 분할)과 `type: 'row'`(수평 분할)을 중첩 선언해 다중 분할 그리드를 구성합니다.
 * [KO] - 좌측: `{ type: 'col', children: [['top-left'], ['bottom-left']] }` (위아래 분할)
 * [KO] - 우측: `{ type: 'row', children: [['right-a'], ['right-b']] }` (좌우 분할)
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    children: [
      {
        type: 'col',
        children: [['top-left'], ['bottom-left']],
      },
      {
        type: 'row',
        children: [['right-a'], ['right-b']],
      },
    ],
  },
};
