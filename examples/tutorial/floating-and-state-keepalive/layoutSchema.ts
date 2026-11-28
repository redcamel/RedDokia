import type { RedDokiaLayoutSchema } from 'reddokia';
import popoutFaviconUrl from './popout-favicon.svg';

/**
 * [EN] Custom SVG favicon (`popoutFavicon`) shown on native OS pop-out windows to distinguish them from the host page favicon.
 * [KO] 호스트 페이지 기본 파비콘과 구별되도록 OS 네이티브 팝아웃 창에 적용하는 커스텀 SVG 파비콘(`popoutFavicon`)입니다.
 */
export const popoutFavicon = popoutFaviconUrl;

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
