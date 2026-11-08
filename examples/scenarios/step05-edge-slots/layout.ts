import type { RedDokiaLayoutSchema } from '../../../src';

/**
 * Step 05: 5-Corner EdgeSlot 사이드 및 하단 독
 * - left-top / left-bottom / right-top / right-bottom / bottom 5개 슬롯이
 *   좌/우 엣지 스트립 바 아이콘 및 단축키(Alt+1, Alt+2, Alt+4)와 자동 매핑됩니다.
 */
export const step05Layout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'col',
      size: 240,
      children: [
        { edgeSlot: 'left-top', views: ['slot-left-top'] },
        { edgeSlot: 'left-bottom', views: ['slot-left-bottom'] }
      ]
    },
    {
      type: 'col',
      size: 520,
      children: [
        { centerStage: true, size: 700, views: ['edge-guide-center'] },
        { edgeSlot: 'bottom', size: 220, views: ['slot-bottom'] }
      ]
    },
    {
      type: 'col',
      size: 240,
      children: [
        { edgeSlot: 'right-top', views: ['slot-right-top'] },
        { edgeSlot: 'right-bottom', views: ['slot-right-bottom'] }
      ]
    }
  ]
};
