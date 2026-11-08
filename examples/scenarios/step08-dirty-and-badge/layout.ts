import type { RedDokiaLayoutSchema } from '../../../src';

/**
 * Step 08: 수정 표시자(dirty) & 알림 배지(badge) & updateViewMetadata
 */
export const step08Layout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      size: 620,
      centerStage: true,
      views: ['live-editor']
    },
    {
      size: 380,
      views: ['diagnostics-panel']
    }
  ]
};
