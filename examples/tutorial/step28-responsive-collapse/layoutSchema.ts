import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Step 28 layout schema: 3-column workbench with left (`<680px`), right (`<920px`), and bottom (`<480px H`) edge slots around a protected CenterStage.
 * [KO] Step 28 레이아웃 스키마: 보호된 CenterStage 주변에 좌측(`<680px`), 우측(`<920px`), 하단(`<480px H`) 엣지 슬롯을 배치한 3단 워크벤치입니다.
 */
export const step28LayoutSchema: RedDokiaLayoutSchema = {
  id: 'resp-root',
  // [EN] Horizontal root split across Left, Middle Column, and Right
  // [KO] 좌측 사이드바, 중앙 컬럼, 우측 인스펙터를 나누는 루트 수평 분할
  type: 'row',
  children: [
    {
      id: 'resp-left',
      // [EN] Left sidebar that auto-collapses when viewport width drops below 680px
      // [KO] 뷰포트 폭이 680px 미만으로 줄어들면 자동으로 접히는 좌측 사이드바
      edgeSlot: 'left-top',
      views: ['resp-left-view'],
      size: 210,
    },
    {
      id: 'resp-mid-col',
      // [EN] Protected middle column containing CenterStage and Bottom Console
      // [KO] CenterStage와 하단 콘솔을 포함하는 보호된 중앙 수직 분할 컬럼
      type: 'col',
      centerStage: true,
      weight: 1000,
      children: [
        {
          id: 'resp-center',
          // [EN] Protected CenterStage that never auto-collapses
          // [KO] 반응형 축소 시에도 절대 자동으로 접히지 않는 보호된 CenterStage
          centerStage: true,
          views: ['resp-center-view'],
          weight: 70,
        },
        {
          id: 'resp-bottom',
          // [EN] Bottom console that auto-collapses when viewport height drops below 480px
          // [KO] 뷰포트 높이가 480px 미만으로 줄어들면 자동으로 접히는 하단 콘솔
          edgeSlot: 'bottom',
          views: ['resp-bottom-view'],
          weight: 30,
        },
      ],
    },
    {
      id: 'resp-right',
      // [EN] Right inspector that auto-collapses first when viewport width drops below 920px
      // [KO] 뷰포트 폭이 920px 미만으로 줄어들 때 가장 먼저 자동으로 접히는 우측 인스펙터
      edgeSlot: 'right-top',
      views: ['resp-right-view'],
      size: 210,
    },
  ],
};
