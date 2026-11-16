import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] IDE Sidebars & Slide-Over Drawer: `left` uses `edgeBar: true` for a docked sidebar, while `right` uses `drawer: true` for a slide-over overlay drawer.
 * [KO] 사이드바 & 오버레이 드로어: `left`는 `edgeBar: true`로 화면 분할 사이드바를, `right`는 `drawer: true`로 중앙 화면을 가리지 않는 서랍을 구성합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  left: {
    views: ['explorer'],
    size: 220,
    edgeBar: true,
  },
  center: ['editor'],
  right: {
    views: ['copilot-drawer'],
    size: 280,
    drawer: true,
  },
  bottom: {
    views: ['terminal'],
    size: 160,
  },
};
