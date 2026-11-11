import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] 5-Corner peripheral IDE layout mapping `edgeSlot` groups (`left-top`, `left-bottom`, `bottom`, `right-top`, `right-bottom`) around `centerStage`.
 * [KO] 중앙 `centerStage` 주변에 5개 외곽 슬롯(`left-top`, `left-bottom`, `bottom`, `right-top`, `right-bottom`)을 배치해 좌·우 EdgeBar 레일과 자동 연동하는 IDE 스키마입니다.
 */
export const step06LayoutSchema: RedDokiaLayoutSchema = {
  id: 'edge-root',
  type: 'row',
  children: [
    {
      id: 'edge-left-col',
      // [EN] Left sidebar column hosting `left-top` and `left-bottom` slots
      // [KO] 좌상단(`left-top`)과 좌하단(`left-bottom`) 슬롯을 담는 좌측 사이드바 컬럼
      type: 'col',
      size: 230,
      children: [
        {
          id: 'edge-lt',
          edgeSlot: 'left-top',
          views: ['edge-explorer'],
          weight: 55,
        },
        {
          id: 'edge-lb',
          edgeSlot: 'left-bottom',
          views: ['edge-outline'],
          weight: 45,
        },
      ],
    },
    {
      id: 'edge-mid-col',
      // [EN] Center column stacking primary `centerStage` above the `bottom` terminal slot
      // [KO] 중앙 `centerStage` 문서 영역과 하단(`bottom`) 터미널 슬롯을 상하로 적층한 중앙 컬럼
      type: 'col',
      centerStage: true,
      weight: 1000,
      children: [
        {
          id: 'edge-center',
          centerStage: true,
          views: ['edge-canvas'],
          weight: 68,
        },
        {
          id: 'edge-bot',
          edgeSlot: 'bottom',
          views: ['edge-terminal'],
          weight: 32,
        },
      ],
    },
    {
      id: 'edge-right-col',
      // [EN] Right sidebar column hosting `right-top` and `right-bottom` slots
      // [KO] 우상단(`right-top`)과 우하단(`right-bottom`) 슬롯을 담는 우측 사이드바 컬럼
      type: 'col',
      size: 230,
      children: [
        {
          id: 'edge-rt',
          edgeSlot: 'right-top',
          views: ['edge-props'],
          weight: 50,
        },
        {
          id: 'edge-rb',
          edgeSlot: 'right-bottom',
          views: ['edge-layers'],
          weight: 50,
        },
      ],
    },
  ],
};
