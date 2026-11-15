import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] 2-column `{ left, center }` layout with a 260px spawner sidebar on the left and a dynamic stage in the center.
 * [KO] 좌측 260px 탭 생성 런처(`left`)와 동적 탭이 열리는 중앙 영역(`center`)으로 구성된 레이아웃입니다.
 */
export const step21LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] 260px launcher sidebar
  // [KO] 고정 260px 폭 런처 사이드바
  left: {
    views: ['dyn-spawner'],
    size: 260,
  },

  // [EN] Target center stage where dynamic template instances and registered views open
  // [KO] 동적 템플릿 인스턴스 및 런타임 등록 뷰가 열리는 중앙 영역
  center: ['dyn-template'],
};
