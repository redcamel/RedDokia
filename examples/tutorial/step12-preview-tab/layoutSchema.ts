import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Two-column IDE layout with a 250px `left` file explorer and a `center` editor stage.
 * [KO] 좌측 250px 파일 탐색기(`left`)와 중앙 에디터 영역(`center`)으로 구성된 2컬럼 레이아웃입니다.
 */
export const step12LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] File explorer sidebar (250px)
  // [KO] 좌측 파일 탐색기 사이드바 (250px)
  left: {
    views: ['prev-file-tree'],
    size: 250,
  },

  // [EN] Main editor stage starting with 1 permanent tab and 1 italic preview tab ('prev-file-a')
  // [KO] 일반 탭('prev-pinned-readme') 1개와 이탤릭 프리뷰 탭('prev-file-a') 1개로 시작하는 중앙 에디터
  center: {
    views: ['prev-pinned-readme', 'prev-file-a'],
    activeViewId: 'prev-file-a',
  },
};
