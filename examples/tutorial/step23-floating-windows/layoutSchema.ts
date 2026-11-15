import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] `{ center, right }` layout with a Floating Control Deck in `center` and a multi-tab tool dock in `right`.
 * [KO] 중앙 플로팅 컨트롤 데크(`center`)와 플로팅 창으로 분리할 인스펙터 탭 그룹(`right`)으로 구성된 레이아웃입니다.
 */
export const step23LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] Main floating control deck
  // [KO] 중앙 플로팅 컨트롤 데크
  center: ['flt-workspace'],

  // [EN] Right inspector tabs that can be detached into floating windows via `floatView` or `floatGroup('right')`
  // [KO] `floatView` 또는 `floatGroup('right')`으로 플로팅 창으로 분리할 수 있는 우측 탭 그룹
  right: {
    views: ['flt-inspector-a', 'flt-inspector-b'],
    size: 360,
  },
};
