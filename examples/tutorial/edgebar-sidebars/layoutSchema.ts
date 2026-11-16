import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Pin `explorer` & `search` to `leftTopEdgeBar` (`left-top`), `git` to `leftBottomEdgeBar` (`left-bottom`), and `inspector` to `rightTopEdgeBar` (`right-top`).
 * [KO] 좌측 상단(`leftTopEdgeBar`)에 `explorer`·`search`를, 좌측 하단(`leftBottomEdgeBar`)에 `git`을, 우측 상단(`rightTopEdgeBar`)에 `inspector`를 등록합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  leftTopEdgeBar: ['explorer', 'search'],
  leftBottomEdgeBar: ['git'],
  rightTopEdgeBar: ['inspector'],
  center: ['editor'],
  bottom: {
    views: ['terminal'],
    size: 160,
  },
};
