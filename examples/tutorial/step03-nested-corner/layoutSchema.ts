import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] 2×2 Quad Grid layout: a horizontal root ('row') dividing two vertical columns ('col') that meet at a 2D corner (+).
 * [KO] 2×2 4분할 그리드 스키마: 가로 루트('row') 아래에 좌·우 두 개의 세로 컬럼('col')을 배치해 4방향 교차점(+)을 형성합니다.
 */
export const step03LayoutSchema: RedDokiaLayoutSchema = {
  id: 'quad-root',
  // [EN] Root horizontal split (left column 50% : right column 50%)
  // [KO] 루트 좌우 수평 분할 (좌측 컬럼 50% : 우측 컬럼 50% 비율)
  type: 'row',
  children: [
    {
      id: 'quad-left-col',
      // [EN] Left vertical split (Top-Left NW 50% : Bottom-Left SW 50%)
      // [KO] 좌측 컬럼 상하 수직 분할 (좌상단 NW 50% : 좌하단 SW 50%)
      type: 'col',
      weight: 50,
      children: [
        { id: 'quad-nw', views: ['quad-view-nw'], weight: 50 },
        { id: 'quad-sw', views: ['quad-view-sw'], weight: 50 },
      ],
    },
    {
      id: 'quad-right-col',
      // [EN] Right vertical split (Top-Right NE 50% : Bottom-Right SE 50%)
      // [KO] 우측 컬럼 상하 수직 분할 (우상단 NE 50% : 우하단 SE 50%)
      type: 'col',
      weight: 50,
      children: [
        { id: 'quad-ne', views: ['quad-view-ne'], weight: 50 },
        { id: 'quad-se', views: ['quad-view-se'], weight: 50 },
      ],
    },
  ],
};
