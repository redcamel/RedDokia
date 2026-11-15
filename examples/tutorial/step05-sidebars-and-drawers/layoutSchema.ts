import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] IDE Sidebars & Slide-Over Drawer: `left` and `bottom` resize the grid, while `right` (listed in `edgeDrawerSlots`) slides over `center` as an overlay drawer.
 * [KO] 사이드바 & 오버레이 드로어: `left`와 `bottom`은 화면을 분할하며 열리고, `edgeDrawerSlots`에 지정된 `right`는 중앙 화면을 가리지 않고 서랍처럼 열립니다.
 */
export const step05LayoutSchema: RedDokiaLayoutSchema = {
  left: {
    views: ['explorer'],
    size: 220,
  },
  center: ['editor'],
  right: {
    views: ['copilot-drawer'],
    size: 280,
  },
  bottom: {
    views: ['terminal'],
    size: 160,
  },
};
