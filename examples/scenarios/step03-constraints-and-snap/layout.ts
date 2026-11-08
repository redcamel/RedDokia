import type { RedDokiaLayoutSchema } from '../../../src';

/**
 * Step 03: 크기 제약(minSize · maxSize) & Cascade Push & 스냅 접기(snap)
 * - 좌측 패널: minSize: 160, maxSize: 420, snap: true (88px 미만으로 밀면 자동 접힘)
 * - 중앙 패널: minSize: 220, snap: false (최소 220px 보장, 접히지 않음)
 * - 우측 패널: minSize: 150, snap: true
 */
export const step03Layout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      id: 'group-snap-left',
      size: 280,
      minSize: 160,
      maxSize: 420,
      snap: true,
      views: ['constrained-left']
    },
    {
      id: 'group-middle',
      size: 440,
      minSize: 220,
      snap: false,
      centerStage: true,
      views: ['constrained-center']
    },
    {
      id: 'group-snap-right',
      size: 280,
      minSize: 150,
      snap: true,
      views: ['constrained-right']
    }
  ]
};
