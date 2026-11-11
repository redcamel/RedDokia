import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] 2-column layout with a fixed 260px spawner sidebar on the left and a dynamic stage on the right.
 * [KO] 좌측 고정 260px 스포너 사이드바와 우측 동적 탭 생성 스테이지로 구성된 2열 레이아웃입니다.
 */
export const step21LayoutSchema: RedDokiaLayoutSchema = {
  id: 'dyn-root',
  type: 'row',
  children: [
    {
      id: 'dyn-launcher',
      // [EN] Fixed-pixel launcher sidebar (`size: 260`)
      // [KO] 고정 픽셀 폭(`size: 260`)을 갖는 런처 사이드바
      views: ['dyn-spawner'],
      size: 260,
    },
    {
      id: 'dyn-stage',
      centerStage: true,
      // [EN] Target group where dynamic template instances and registered views open
      // [KO] 동적 템플릿 인스턴스 및 런타임 등록 뷰가 열리는 대상 스테이지 그룹
      views: ['dyn-template'],
      weight: 740,
    },
  ],
};
