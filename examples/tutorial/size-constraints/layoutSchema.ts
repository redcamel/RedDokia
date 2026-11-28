import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Configure `size`, `minSize`, `maxSize`, `fixed`, and `snap` on split groups inside `contents` (`type` defaults to `'row'`).
 * [KO] `contents` 내부의 각 분할 그룹에 고정 폭(`fixed`), 최소/최대 크기(`minSize`, `maxSize`), 끝까지 밀어 접기(`snap`)를 설정합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    children: [
      {
        children: ['fixed-nav'],
        size: 220,
        minSize: 170,
        maxSize: 320,
        // [EN] Locks 220px width on viewport resize while allowing manual drag within minSize~maxSize
        // [KO] 창 리사이즈 시 220px 고정 폭 유지 (수동 드래그는 minSize~maxSize 범위로 제한)
        fixed: true,
      },
      {
        children: ['elastic-stage'],
        // [EN] Absorbs remaining horizontal space while never shrinking below 260px
        // [KO] 남은 가로 공간을 유연하게 채우되 최소 260px 이하로는 줄어들지 않음
        minSize: 260,
      },
      {
        children: ['snap-inspector'],
        size: 240,
        minSize: 180,
        maxSize: 360,
        // [EN] Drag past half of minSize toward the edge to snap-collapse this panel shut
        // [KO] minSize 절반 이하로 끝까지 밀면 패널이 자동으로 스냅 접힘
        snap: true,
      },
    ],
  },
};
