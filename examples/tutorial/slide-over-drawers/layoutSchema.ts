import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Configure `drawer: true` on `rightTopEdgeBar` so the panel slides over the workspace without shrinking the center editor.
 * [KO] `rightTopEdgeBar`에 `drawer: true`를 설정하여 중앙 에디터 폭을 줄이지 않고 위로 부드럽게 덮는 슬라이드 오버 서랍(Drawer)을 구성합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  leftTopEdgeBar: {
    children: ['explorer'],
    size: 220,
  },
  rightTopEdgeBar: {
    children: ['copilot-drawer'],
    drawer: true,
    size: 280,
  },
  contents: ['editor'],
};
