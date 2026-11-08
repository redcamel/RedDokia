import type { RedDokiaLayoutSchema } from '../../../src';

/**
 * Step 16: 120fps onViewResize 텔레메트리, WAI-ARIA 키보드 접근성 & 전체 상태 JSON 스냅샷
 */
export const step16Layout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      id: 'group-snapshot-main',
      size: 560,
      centerStage: true,
      views: ['snapshot-lab', 'a11y-guide'],
      activeView: 'snapshot-lab'
    },
    {
      id: 'group-telemetry',
      size: 440,
      views: ['resize-telemetry']
    }
  ]
};
