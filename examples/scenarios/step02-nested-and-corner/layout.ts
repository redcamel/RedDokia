import type { RedDokiaLayoutSchema } from '../../../src';

/**
 * Step 02: 중첩 그리드 (2×2 Quad Viewport)
 * - 가로(row)와 세로(col)가 교차하는 중앙 지점에 2D 십자(+) Corner Sash가 자동 생성됩니다.
 */
export const step02Layout: RedDokiaLayoutSchema = {
  type: 'col',
  children: [
    {
      type: 'row',
      size: 550,
      children: [
        { size: 500, views: ['quad-tl'] },
        { size: 500, views: ['quad-tr'] }
      ]
    },
    {
      type: 'row',
      size: 450,
      children: [
        { size: 500, views: ['quad-bl'] },
        { size: 500, views: ['quad-br'] }
      ]
    }
  ]
};
