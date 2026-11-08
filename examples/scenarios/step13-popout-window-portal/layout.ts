import type { RedDokiaLayoutSchema } from '../../../src';

/**
 * Step 13: 멀티 모니터 브라우저 네이티브 팝아웃 포털 (popoutView / window.open)
 */
export const step13Layout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      id: 'group-popout-main',
      size: 560,
      centerStage: true,
      views: ['popout-controller']
    },
    {
      id: 'group-popout-target',
      size: 440,
      views: ['popout-telemetry']
    }
  ]
};
