import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Pin `explorer` & `search` to `leftEdgeBar` (`left-top`), `git` to `leftBottomEdgeBar` (`left-bottom`), and `inspector` to `rightEdgeBar` (`right-top`).
 * [KO] 좌측 상단(`leftEdgeBar`)에 `explorer`·`search`를, 좌측 하단(`leftBottomEdgeBar`)에 `git`을, 우측(`rightEdgeBar`)에 `inspector`를 등록합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  leftEdgeBar: ['explorer', 'search'],
  leftBottomEdgeBar: ['git'],
  rightEdgeBar: ['inspector'],
  center: ['editor'],
  bottom: {
    views: ['terminal'],
    size: 160,
  },
};
