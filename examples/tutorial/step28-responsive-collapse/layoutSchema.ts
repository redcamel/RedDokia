import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] `{ left, center, right, bottom }` workbench where sidebars auto-collapse in priority order (`right` → `left` → `bottom`) on narrow screens.
 * [KO] 화면이 좁아지면 `right` → `left` → `bottom` 순서로 사이드바가 자동 접히고 중앙 `center` 영역을 지키는 반응형 워크벤치입니다.
 */
export const step28LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] Left sidebar (auto-collapses when viewport width < 680px)
  // [KO] 좌측 사이드바 (화면 폭 680px 미만에서 자동 접힘)
  left: {
    views: ['resp-left-view'],
    size: 210,
  },

  // [EN] Protected center workspace (never auto-collapses)
  // [KO] 반응형 축소 시에도 절대 접히지 않는 중앙 메인 화면
  center: ['resp-center-view'],

  // [EN] Right inspector (auto-collapses first when viewport width < 920px)
  // [KO] 우측 인스펙터 (화면 폭 920px 미만에서 가장 먼저 자동 접힘)
  right: {
    views: ['resp-right-view'],
    size: 210,
  },

  // [EN] Bottom console (auto-collapses when viewport height < 480px)
  // [KO] 하단 콘솔 (화면 높이 480px 미만에서 자동 접힘)
  bottom: ['resp-bottom-view'],
};
