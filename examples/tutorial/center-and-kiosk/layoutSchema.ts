import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Compare a normal group (`['scratchpad']`), a protected `contentsStage: true` document group (`renderEmptyContents`), and a headerless locked preview group (`showHeader: false`, `locked: true`) inside `contents`.
 * [KO] `contents` 안에서 탭을 모두 닫으면 사라지는 일반 그룹(`['scratchpad']`), 빈 화면에서도 유지되는 메인 스테이지(`contentsStage: true`, `renderEmptyContents`), 탭 바를 숨기고 잠근 고정 프리뷰(`showHeader: false`, `locked: true`)를 비교합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    type: 'row',
    children: [
      {
        children: ['scratchpad'],
        size: 220,
      },
      {
        children: ['main-doc', 'readme-doc'],
        contentsStage: true,
      },
      {
        children: ['live-preview'],
        size: 260,
        showHeader: false,
        locked: true,
      },
    ],
  },
};
