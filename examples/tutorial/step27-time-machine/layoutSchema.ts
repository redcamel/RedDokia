import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] `{ left, center }` layout with a collapsible 230px left sidebar and a multi-tab center stage for testing Undo/Redo history.
 * [KO] 접을 수 있는 230px 좌측 사이드바(`left`)와 실행 취소/다시 실행(Alt+Z)을 테스트하는 중앙 영역(`center`)으로 구성됩니다.
 */
export const step27LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] Left sidebar (230px)
  // [KO] 좌측 사이드바 (230px)
  left: {
    views: ['tm-sidebar'],
    size: 230,
  },

  // [EN] Center stage hosting Layout Time Machine and Secondary Doc tabs
  // [KO] Layout Time Machine 및 Secondary Doc 탭을 호스팅하는 중앙 영역
  center: ['tm-main', 'tm-doc-b'],
};
