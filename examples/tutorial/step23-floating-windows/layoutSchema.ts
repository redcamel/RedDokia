import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] 2-column layout with a main Floating Control Deck on the left and a tool dock (`flt-inspector-a`, `flt-inspector-b`) on the right.
 * [KO] 좌측 플로팅 컨트롤 데크와 우측 툴 도크(`flt-inspector-a`, `flt-inspector-b`)로 구성된 2열 레이아웃입니다.
 */
export const step23LayoutSchema: RedDokiaLayoutSchema = {
  id: 'flt-root',
  type: 'row',
  children: [
    {
      id: 'flt-main-stage',
      centerStage: true,
      views: ['flt-workspace'],
      weight: 60,
    },
    {
      id: 'flt-tool-dock',
      // [EN] Inspector tabs that can be detached into floating windows via `floatView` or `floatGroup`
      // [KO] `floatView` 또는 `floatGroup`으로 플로팅 창으로 분리할 수 있는 인스펙터 탭 그룹
      views: ['flt-inspector-a', 'flt-inspector-b'],
      weight: 40,
    },
  ],
};
