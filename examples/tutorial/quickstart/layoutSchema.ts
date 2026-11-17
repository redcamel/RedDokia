import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Simplest workspace layout inside `contents`: place 2 panels side by side with `type: 'row'`.
 * [KO] `contents` 영역 안에 `type: 'row'`로 2개의 패널(`explorer`, `preview`)을 나란히 배치하는 가장 단순한 레이아웃입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    type: 'row',
    children: [['explorer'], ['preview']],
  },
};
