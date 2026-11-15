import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] 2×2 Grid: a horizontal `row` containing two vertical `col` splits.
 * [KO] 2×2 4분할 그리드: 좌우 `row` 안에 좌·우 두 개의 상하 `col` 분할을 넣으면 중앙 십자(+) 교차점이 자동 생성됩니다.
 */
export const step03LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] Root horizontal split (Left Column | Right Column)
  // [KO] 최상위 좌우 분할 (왼쪽 컬럼 | 오른쪽 컬럼)
  type: 'row',
  children: [
    // [EN] Left column split (Top-Left NW / Bottom-Left SW)
    // [KO] 왼쪽 컬럼 상하 분할 (좌상단 NW / 좌하단 SW)
    {
      type: 'col',
      children: [['quad-view-nw'], ['quad-view-sw']],
    },

    // [EN] Right column split (Top-Right NE / Bottom-Right SE)
    // [KO] 오른쪽 컬럼 상하 분할 (우상단 NE / 우하단 SE)
    {
      type: 'col',
      children: [['quad-view-ne'], ['quad-view-se']],
    },
  ],
};
