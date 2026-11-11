import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Step 25 layout schema: fixed-pixel Explorer sidebar on the left and a multi-tab center stage on the right.
 * [KO] Step 25 레이아웃 스키마: 좌측 고정 픽셀(240px) 사이드바와 우측 다중 탭 센터 스테이지로 구성됩니다.
 */
export const step25LayoutSchema: RedDokiaLayoutSchema = {
  id: 'pers-root',
  // [EN] Horizontal split between sidebar and main editor stage
  // [KO] 사이드바와 메인 에디터 스테이지 간의 수평 분할
  type: 'row',
  children: [
    {
      id: 'pers-left',
      // [EN] Fixed 240px Explorer sidebar
      // [KO] 240px 고정 폭 탐색기 사이드바
      views: ['pers-sidebar'],
      size: 240,
    },
    {
      id: 'pers-center',
      // [EN] Protected center stage hosting Persistence Guide and Scratchpad tabs
      // [KO] Persistence Guide와 Scratchpad 탭을 호스팅하는 보호된 센터 스테이지
      centerStage: true,
      views: ['pers-editor', 'pers-notes'],
      weight: 760,
    },
  ],
};
