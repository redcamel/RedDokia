import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] File Explorer (`leftTopEdgeBar`) + Editor Stage (`contents`) demonstrating italic `preview: true` tabs and runtime title updates via `updateView()`.
 * [KO] 파일 탐색기(`leftTopEdgeBar`)와 에디터(`contents`)에서 이탤릭 임시 프리뷰 탭(`preview: true`) 승격 및 `updateView()`를 통한 탭 제목 변경을 시연합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  leftTopEdgeBar: {
    children: ['file-tree'],
    size: 240,
  },
  contents: {
    children: ['readme', 'file-a'],
    activeViewId: 'file-a',
  },
};
