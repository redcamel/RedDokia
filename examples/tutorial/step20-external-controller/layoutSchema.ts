import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] 3-column horizontal split layout controlled from an external host application toolbar via `onReady(controller)`.
 * [KO] 외부 호스트 애플리케이션 툴바에서 `onReady(controller)` 핸들로 제어하는 3열 수평 분할 레이아웃입니다.
 */
export const step20LayoutSchema: RedDokiaLayoutSchema = {
  id: 'ext-root',
  type: 'row',
  children: [
    {
      id: 'ext-left',
      views: ['ext-nav'],
      weight: 30,
    },
    {
      id: 'ext-center',
      centerStage: true,
      views: ['ext-editor'],
      weight: 40,
    },
    {
      id: 'ext-right',
      views: ['ext-preview'],
      weight: 30,
    },
  ],
};
