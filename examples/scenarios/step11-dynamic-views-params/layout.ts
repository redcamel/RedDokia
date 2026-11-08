import type { RedDokiaLayoutSchema } from '../../../src';

/**
 * Step 11: 런타임 동적 뷰 생성 (registerView) & params 주입
 */
export const step11Layout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      id: 'group-spawner',
      size: 460,
      views: ['dynamic-spawner']
    },
    {
      id: 'group-dynamic-stage',
      size: 540,
      centerStage: true,
      views: ['welcome-stage']
    }
  ]
};
