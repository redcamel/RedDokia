import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] `{ left, center }` layout with a 240px Explorer sidebar and a multi-tab center stage persisted via `storageKey`.
 * [KO] 좌측 240px 탐색기 사이드바(`left`)와 `storageKey`로 자동 저장되는 다중 탭 중앙 영역(`center`)으로 구성됩니다.
 */
export const step25LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] 240px Explorer sidebar
  // [KO] 240px 폭 탐색기 사이드바
  left: {
    views: ['pers-sidebar'],
    size: 240,
  },

  // [EN] Center stage hosting Persistence Guide and Scratchpad tabs
  // [KO] Persistence Guide와 Scratchpad 탭을 담는 중앙 작업 영역
  center: ['pers-editor', 'pers-notes'],
};
