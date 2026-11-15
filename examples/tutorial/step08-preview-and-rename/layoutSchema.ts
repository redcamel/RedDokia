import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] File Explorer (`left`) + Editor Stage (`center`) demonstrating italic `preview: true` tabs and `renamable: true` inline tab renaming (`F2`).
 * [KO] 파일 탐색기(`left`)와 에디터(`center`)에서 이탤릭 임시 프리뷰 탭(`preview: true`) 승격 및 탭 이름 인라인 변경(`renamable: true`, `F2`)을 시연합니다.
 */
export const step08LayoutSchema: RedDokiaLayoutSchema = {
  left: {
    views: ['file-tree'],
    size: 240,
  },
  center: {
    views: ['readme', 'file-a'],
    activeViewId: 'file-a',
  },
};
