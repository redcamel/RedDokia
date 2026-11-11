import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] 2-level nested split layout: horizontal root ('row') containing a left group and a vertical right split ('col').
 * [KO] 2단계 중첩 분할 스키마: 좌우 분할 루트('row') 안에 좌측 그룹과 우측 상하 분할('col')을 배치합니다.
 */
export const step02LayoutSchema: RedDokiaLayoutSchema = {
  id: 'basic-root',
  // [EN] Root split along the horizontal axis (left 45% : right 55%)
  // [KO] 루트 수평 분할 (좌측 45% : 우측 55% 비율)
  type: 'row',
  children: [
    { id: 'basic-left', views: ['split-alpha'], weight: 45 },
    {
      id: 'basic-right-col',
      // [EN] Nested vertical split inside the right column (top 55% : bottom 45%)
      // [KO] 우측 영역 내부의 상하 수직 분할 (상단 55% : 하단 45% 비율)
      type: 'col',
      weight: 55,
      children: [
        { id: 'basic-top', views: ['split-beta'], weight: 55 },
        { id: 'basic-bottom', views: ['split-gamma'], weight: 45 },
      ],
    },
  ],
};
