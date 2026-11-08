import type { RedDokiaLayoutSchema } from '../../../src';

/**
 * Step 07: 고정 탭(pinned: true) & 닫기 방지(closable: false)
 */
export const step07Layout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      id: 'group-pin-demo',
      centerStage: true,
      views: ['pin-home', 'sys-locked', 'normal-tab-1', 'normal-tab-2'],
      activeView: 'pin-home'
    }
  ]
};
