import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Combine `type: 'row'` (left/right) and `type: 'col'` (top/bottom) to split the screen freely.
 * [KO] `type: 'row'`(좌우 분할)와 `type: 'col'`(상하 분할)을 조합해 원하는 구조로 화면을 나눕니다.
 */
export const step02LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] 'row': split children horizontally (Left | Right)
  // [KO] 'row': 자식들을 좌우(가로 방향)로 나란히 분할합니다
  type: 'row',
  children: [
    // [EN] 1st child (Left): tab group containing 'split-alpha'
    // [KO] 왼쪽 영역: 'split-alpha' 뷰를 담는 탭 그룹
    ['split-alpha'],

    // [EN] 2nd child (Right): nested 'col' split dividing Top / Bottom
    // [KO] 오른쪽 영역: 'col'(상하 분할)을 중첩해 위·아래로 한 번 더 나눕니다
    {
      type: 'col',
      children: [
        // [EN] Top-Right tab group
        // [KO] 우측 상단 탭 그룹
        ['split-beta'],

        // [EN] Bottom-Right tab group
        // [KO] 우측 하단 탭 그룹
        ['split-gamma'],
      ],
    },
  ],
};
