import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] `{ center, right }` layout with a Popout Control Deck in `center` and a multi-tab monitor group in `right`.
 * [KO] 중앙 팝아웃 제어 데크(`center`)와 듀얼 모니터 OS 창으로 분리할 우측 모니터 탭 그룹(`right`)으로 구성됩니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: ['control'],
  rightTopEdgeBar: {
    views: ['monitor-a', 'monitor-b'],
    size: 360,
  },
};
