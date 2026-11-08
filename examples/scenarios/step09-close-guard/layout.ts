import type { RedDokiaLayoutSchema } from '../../../src';

/**
 * Step 09: 비동기 탭 닫기 가드 훅 (onBeforeCloseView)
 */
export const step09Layout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      centerStage: true,
      views: ['unsaved-doc', 'clean-doc'],
      activeView: 'unsaved-doc'
    }
  ]
};
