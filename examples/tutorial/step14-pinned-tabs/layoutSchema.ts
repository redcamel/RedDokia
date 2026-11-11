import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Single-group layout with 2 pinned tabs and 6 standard tabs to demonstrate pinning and horizontal wheel scrolling.
 * [KO] 고정 탭(Pinned) 2개와 일반 탭 6개를 단일 그룹에 배치하여 탭 고정 및 가로 휠 스크롤을 시연하는 레이아웃입니다.
 */
export const step14LayoutSchema: RedDokiaLayoutSchema = {
  id: 'pin-root',
  type: 'row',
  children: [
    {
      id: 'pin-main-group',
      centerStage: true,
      // [EN] 8 tabs total: 'pin-home' and 'pin-metrics' start pinned on the left
      // [KO] 총 8개 탭: 'pin-home'과 'pin-metrics'는 좌측에 고정된(pinned) 상태로 시작
      views: [
        'pin-home',
        'pin-metrics',
        'pin-tab-1',
        'pin-tab-2',
        'pin-tab-3',
        'pin-tab-4',
        'pin-tab-5',
        'pin-tab-6',
      ],
      weight: 100,
    },
  ],
};
