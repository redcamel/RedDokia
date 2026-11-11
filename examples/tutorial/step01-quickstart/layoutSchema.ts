import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Declarative initial docking tree schema (100% shared across React, Vue, Svelte, and Vanilla).
 * [KO] 선언형 초기 도킹 레이아웃 트리 스키마 (React, Vue, Svelte, Vanilla 모든 환경에서 100% 동일하게 공유).
 */
export const step01LayoutSchema: RedDokiaLayoutSchema = {
  id: 'qs-root',
  // [EN] Split direction: 'row' (horizontal left/right) or 'column' (vertical top/bottom)
  // [KO] 분할 방향: 'row' (좌우 수평 분할) 또는 'column' (상하 수직 분할)
  type: 'row',
  children: [
    // [EN] Left tab group hosting 'qs-welcome' with 50% relative weight
    // [KO] 좌측 탭 그룹: 'qs-welcome' 뷰를 배치하며 50% 비율 가중치 부여
    { id: 'qs-left', views: ['qs-welcome'], weight: 50 },
    // [EN] Right tab group hosting 'qs-inspector' with 50% relative weight
    // [KO] 우측 탭 그룹: 'qs-inspector' 뷰를 배치하며 50% 비율 가중치 부여
    { id: 'qs-right', views: ['qs-inspector'], weight: 50 },
  ],
};
