import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Step 27 layout schema: collapsible left sidebar (`edgeSlot: 'left-top'`) and a multi-tab center stage.
 * [KO] Step 27 레이아웃 스키마: 접을 수 있는 좌측 사이드바(`edgeSlot: 'left-top'`)와 다중 탭 센터 스테이지로 구성됩니다.
 */
export const step27LayoutSchema: RedDokiaLayoutSchema = {
  id: 'tm-root',
  // [EN] Horizontal root split between sidebar and main time-machine deck
  // [KO] 사이드바와 메인 타임머신 데크 간의 루트 수평 분할
  type: 'row',
  children: [
    {
      id: 'tm-left',
      // [EN] Left sidebar bound to 'left-top' edge slot for toggleLeftColumn() history testing
      // [KO] toggleLeftColumn() 히스토리 테스트를 위해 'left-top' 엣지 슬롯에 바인딩된 좌측 사이드바
      edgeSlot: 'left-top',
      views: ['tm-sidebar'],
      size: 230,
    },
    {
      id: 'tm-center',
      // [EN] Protected center stage hosting Layout Time Machine and Secondary Doc tabs
      // [KO] Layout Time Machine 및 Secondary Doc 탭을 호스팅하는 보호된 센터 스테이지
      centerStage: true,
      views: ['tm-main', 'tm-doc-b'],
      weight: 770,
    },
  ],
};
