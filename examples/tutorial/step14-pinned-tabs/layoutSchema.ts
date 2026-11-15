import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Single `center` group with 2 pinned tabs and 6 standard tabs to demonstrate pinning and horizontal wheel scrolling.
 * [KO] 고정 탭(Pinned) 2개와 일반 탭 6개를 `center`에 배치하여 탭 고정 및 마우스 휠 가로 스크롤을 시연합니다.
 */
export const step14LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] 8 tabs total: 'overview' and 'telemetry' start pinned on the left edge
  // [KO] 총 8개 탭: 'overview'과 'telemetry'는 좌측 선두에 고정된(pinned: true) 상태로 시작
  center: [
    'overview',
    'telemetry',
    'tab-1',
    'tab-2',
    'tab-3',
    'tab-4',
    'tab-5',
    'tab-6',
  ],
};
