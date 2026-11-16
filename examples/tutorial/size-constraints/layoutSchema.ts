import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Pass an options object to any slot (`left`, `center`, `right`) to configure `size`, `minSize`, `maxSize`, `fixed`, and `snap`.
 * [KO] 각 슬롯(`left`, `center`, `right`)에 옵션 객체를 전달해 고정 폭(`fixed`), 최소/최대 크기(`minSize`, `maxSize`), 끝까지 밀어 접기(`snap`)를 설정합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  leftTopEdgeBar: {
    children: ['fixed-nav'],
    size: 220,
    minSize: 170,
    maxSize: 320,
    fixed: true,
  },
  contents: {
    children: ['elastic-stage'],
    minSize: 260,
  },
  rightTopEdgeBar: {
    children: ['snap-inspector'],
    size: 240,
    minSize: 180,
    maxSize: 360,
    snap: true,
  },
};
