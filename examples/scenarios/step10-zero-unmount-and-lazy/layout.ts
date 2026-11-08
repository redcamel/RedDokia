import type { RedDokiaLayoutSchema } from '../../../src';

/**
 * Step 10: Zero-Unmount 포털 & Lazy Mount (eagerMount)
 * - 좌측 그룹: 'canvas-keepalive' (활성 탭) + 'lazy-tab' (미방문 비활성 탭 -> 클릭 전까지 마운트 안 됨!)
 * - 우측 그룹: 'lifecycle-monitor' (실시간 마운트 상태 매트릭스 모니터)
 */
export const step10Layout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      id: 'group-portal-demo',
      size: 560,
      centerStage: true,
      views: ['canvas-keepalive', 'lazy-tab', 'eager-tab'],
      activeView: 'canvas-keepalive'
    },
    {
      id: 'group-monitor',
      size: 440,
      views: ['lifecycle-monitor']
    }
  ]
};
