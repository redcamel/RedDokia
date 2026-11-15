import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Pass an options object to any zone (`left`, `center`, `right`) to configure `size`, `minSize`, `maxSize`, `fixed`, and `snap`.
 * [KO] 각 영역(`left`, `center`, `right`)에 옵션 객체를 전달해 고정 폭(`fixed`), 최소/최대 크기(`minSize`, `maxSize`), 끝까지 밀어 접기(`snap`)를 설정합니다.
 */
export const step04LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] Fixed 220px left sidebar (clamped between 170px–320px during drag, preserved on window resize)
  // [KO] 고정 220px 좌측 사이드바 (드래그 시 170~320px 제한, 창 크기 변경 시 폭 고정 유지)
  left: {
    views: ['const-fixed-nav'],
    size: 220,
    minSize: 170,
    maxSize: 320,
    fixed: true,
    snap: true,
  },

  // [EN] Elastic center workspace absorbing window resize (minimum 260px)
  // [KO] 창 크기 변화를 탄력적으로 흡수하는 중앙 작업 영역 (최소 260px 보장)
  center: {
    views: ['const-flex-stage'],
    minSize: 260,
  },

  // [EN] Snap-enabled right inspector (auto-collapses to 0px when dragged past half of minSize 180px)
  // [KO] 스냅 접힘이 켜진 우측 인스펙터 (최소 폭 180px의 절반 이하로 밀면 자동으로 접힘)
  right: {
    views: ['const-snap-inspector'],
    size: 240,
    minSize: 180,
    maxSize: 360,
    snap: true,
  },
};
