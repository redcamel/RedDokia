import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Single `center` group with 2 pinned tabs and 6 standard tabs to demonstrate pinning and horizontal wheel scrolling.
 * [KO] 고정 탭(Pinned) 2개와 일반 탭 6개를 `center`에 배치하여 탭 고정 및 마우스 휠 가로 스크롤을 시연합니다.
 */
export const step14LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] 8 tabs total: 'pin-home' and 'pin-metrics' start pinned on the left edge
  // [KO] 총 8개 탭: 'pin-home'과 'pin-metrics'는 좌측 선두에 고정된(pinned: true) 상태로 시작
  center: [
    'pin-home',
    'pin-metrics',
    'pin-tab-1',
    'pin-tab-2',
    'pin-tab-3',
    'pin-tab-4',
    'pin-tab-5',
    'pin-tab-6',
  ],
};
