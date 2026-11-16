import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Pin tool views to peripheral EdgeBar rails via `leftEdgeBar` / `rightEdgeBar` (`drawer: true` enables a slide-over overlay drawer).
 * [KO] `leftEdgeBar`와 `rightEdgeBar`로 좌·우 외곽 아이콘 레일에 고정할 뷰를 선언합니다 (`drawer: true`는 중앙 화면을 가리지 않는 서랍 모드).
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  leftEdgeBar: ['explorer'],
  rightEdgeBar: {
    views: ['copilot-drawer'],
    drawer: true,
    size: 280,
  },

  left: {
    views: ['explorer'],
    size: 220,
  },
  center: ['editor'],
  bottom: {
    views: ['terminal'],
    size: 160,
  },
};
