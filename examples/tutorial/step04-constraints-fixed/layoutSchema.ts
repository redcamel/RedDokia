import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] 3-column layout demonstrating pixel constraints (`minSize`, `maxSize`), `fixed: true` sidebar preservation, and `snap: true` auto-collapse.
 * [KO] 최소/최대 크기 제약(`minSize`, `maxSize`), 컨테이너 리사이즈 시 픽셀 폭을 고정하는 `fixed: true`, 임계치 이하에서 자동 접히는 `snap: true`를 시연하는 3컬럼 스키마입니다.
 */
export const step04LayoutSchema: RedDokiaLayoutSchema = {
  id: 'const-root',
  type: 'row',
  children: [
    {
      id: 'const-fixed-left',
      edgeSlot: 'left-top',
      views: ['const-fixed-nav'],
      // [EN] Fixed 220px width (clamped between 170px–320px during sash drag, preserved during window resize)
      // [KO] 고정 220px 폭 (분할선 드래그 시 170~320px 클램핑, 외부 컨테이너 크기 변경 시 현재 픽셀 폭 유지)
      size: 220,
      minSize: 170,
      maxSize: 320,
      fixed: true,
      snap: true,
    },
    {
      id: 'const-center',
      // [EN] Elastic center stage absorbing container width changes (minimum 260px)
      // [KO] 외부 컨테이너 폭 변화량을 탄력적으로 흡수하는 중앙 작업 영역 (최소 260px 보장)
      centerStage: true,
      views: ['const-flex-stage'],
      weight: 1000,
      minSize: 260,
    },
    {
      id: 'const-snap-right',
      edgeSlot: 'right-top',
      views: ['const-snap-inspector'],
      // [EN] Snap-enabled right inspector (collapses to 0px when dragged past half of minSize 180px)
      // [KO] 스냅 폴딩이 활성화된 우측 인스펙터 (최소 폭 180px의 절반 이하로 밀면 0px로 자동 접힘)
      size: 240,
      minSize: 180,
      maxSize: 360,
      snap: true,
    },
  ],
};
