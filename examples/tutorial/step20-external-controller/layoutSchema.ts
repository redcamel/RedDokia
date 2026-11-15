import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] 3-column `{ left, center, right }` layout controlled from an external host application toolbar via `onReady(controller)`.
 * [KO] 외부 애플리케이션 툴바에서 `onReady(controller)` 핸들로 제어하는 좌·중·우 3열 레이아웃입니다.
 */
export const step20LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] Left navigation panel
  // [KO] 좌측 내비게이션 패널
  left: ['ext-nav'],

  // [EN] Main center editor panel
  // [KO] 중앙 에디터 패널
  center: ['ext-editor'],

  // [EN] Right preview panel
  // [KO] 우측 프리뷰 패널
  right: ['ext-preview'],
};
