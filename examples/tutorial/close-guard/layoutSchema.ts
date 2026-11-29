import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Two side-by-side panels comparing the global `onBeforeCloseView` guard (left) against a per-view `onBeforeClose` override (right).
 * [KO] 좌측 글로벌 `onBeforeCloseView` 가드와 우측 뷰 스키마 개별 `onBeforeClose` 오버라이드를 나란히 비교합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  // [EN] Left tab uses the global guard; right tab overrides it via `viewsSchema`
  // [KO] 좌측 탭은 글로벌 가드를 사용하고, 우측 탭은 `viewsSchema` 개별 가드로 오버라이드합니다
  contents: {
    children: [['global-guard'], ['view-guard']],
  },
};
