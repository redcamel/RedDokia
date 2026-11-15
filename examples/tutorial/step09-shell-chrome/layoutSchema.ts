import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Full workbench shell layout with a 220px `left` sidebar and a `center` editor stage.
 * [KO] 좌측 220px 사이드바(`left`)와 중앙 에디터 영역(`center`)으로 구성된 풀 워크벤치 쉘 레이아웃입니다.
 */
export const step09LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] Left sidebar automatically synced with TopBar View menu and EdgeBar rail
  // [KO] 상단 View 메뉴 및 좌측 EdgeBar 아이콘 레일과 자동 동기화되는 좌측 사이드바
  left: {
    views: ['chrome-nav'],
    size: 220,
  },

  // [EN] Main center editor stage
  // [KO] 중앙 메인 에디터 영역
  center: ['chrome-editor'],
};
