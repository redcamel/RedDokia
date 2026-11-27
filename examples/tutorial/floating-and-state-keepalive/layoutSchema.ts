import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Custom SVG favicon (`popoutFavicon`) shown on native OS pop-out windows to distinguish them from the host page favicon.
 * [KO] 호스트 페이지 기본 파비콘과 구별되도록 OS 네이티브 팝아웃 창에 적용하는 임의의 커스텀 SVG 파비콘(`popoutFavicon`)입니다.
 */
export const popoutFavicon =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">' +
      '<defs><linearGradient id="g" x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#10B981"/><stop offset="100%" stop-color="#06B6D4"/></linearGradient></defs>' +
      '<rect x="4" y="4" width="56" height="56" rx="16" fill="url(#g)"/>' +
      '<path d="M32 14L37.8 26.2L51 32L37.8 37.8L32 50L26.2 37.8L13 32L26.2 26.2L32 14Z" fill="#FFFFFF"/>' +
      '</svg>'
  );

/**
 * [EN] 3-case floating comparison: Left (non-closable tab), Center (closable dirty tab), Right EdgeBar (multi-tab tool panels).
 * [KO] 좌(닫기 불가 탭) · 중(닫기 가능 미저장 탭) · 우(멀티 탭 에지바 패널) 3가지 플로팅 동작을 한 화면에서 비교하는 레이아웃입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  // [EN] Split contents into Non-Closable (left) and Closable (center) panels side by side
  // [KO] 본문을 좌(닫기 불가 탭) · 중(닫기 가능 탭) 2패널로 분할 배치
  contents: {
    children: [['non-closable-tab'], ['closable-tab']],
  },
  // [EN] Right EdgeBar with 2 tool panels for testing individual EdgeBar-origin floating & dock-back
  // [KO] 개별 에지바 도구 창 플로팅 및 원위치 복귀를 테스트할 우측 2패널 에지바 슬롯
  rightTopEdgeBar: {
    children: ['edgebar-panel', 'edgebar-panel-2'],
    size: 260,
  },
};
