import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Two-column IDE layout with a fixed 250px file explorer and a center document stage.
 * [KO] 좌측 250px 고정 파일 탐색기와 우측 중앙 문서 스테이지로 구성된 2컬럼 IDE 레이아웃입니다.
 */
export const step12LayoutSchema: RedDokiaLayoutSchema = {
  id: 'prev-root',
  // [EN] Horizontal split between the Explorer tree and the Editor stage
  // [KO] 파일 탐색기 트리와 에디터 스테이지 간의 수평 분할
  type: 'row',
  children: [
    {
      id: 'prev-explorer-group',
      views: ['prev-file-tree'],
      size: 250,
    },
    {
      id: 'prev-editor-stage',
      centerStage: true,
      // [EN] Starts with one permanent tab ('prev-pinned-readme') and one preview tab ('prev-file-a')
      // [KO] 영구 탭('prev-pinned-readme') 1개와 프리뷰 탭('prev-file-a') 1개로 시작
      views: ['prev-pinned-readme', 'prev-file-a'],
      activeView: 'prev-file-a',
      weight: 750,
    },
  ],
};
