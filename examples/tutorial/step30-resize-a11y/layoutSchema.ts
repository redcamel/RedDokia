import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Step 30 layout schema: 120fps Resize Stream monitor on the left (55%) and a 2-row WAI-ARIA Sash guide column on the right (45%).
 * [KO] Step 30 레이아웃 스키마: 좌측 120fps 리사이즈 스트림 모니터(55%)와 우측 2단 WAI-ARIA 분할선 가이드 컬럼(45%)으로 구성됩니다.
 */
export const step30LayoutSchema: RedDokiaLayoutSchema = {
  id: 'rsz-root',
  // [EN] Horizontal root split between stream monitor and right column
  // [KO] 스트림 모니터와 우측 컬럼 간의 루트 수평 분할
  type: 'row',
  children: [
    {
      id: 'rsz-left',
      // [EN] Protected primary stage displaying the zero-GC onViewResize stream
      // [KO] Zero-GC onViewResize 스트림을 표시하는 보호된 중심 스테이지
      centerStage: true,
      views: ['rsz-stream-monitor'],
      weight: 55,
    },
    {
      id: 'rsz-right-col',
      // [EN] Nested vertical split forming a 2D corner sash intersection
      // [KO] 2D 코너 분할선(Corner Sash) 교차점을 형성하는 우측 수직 분할 컬럼
      type: 'col',
      weight: 45,
      children: [
        {
          id: 'rsz-top',
          views: ['rsz-a11y-top'],
          weight: 50,
        },
        {
          id: 'rsz-bottom',
          views: ['rsz-a11y-bottom'],
          weight: 50,
        },
      ],
    },
  ],
};
