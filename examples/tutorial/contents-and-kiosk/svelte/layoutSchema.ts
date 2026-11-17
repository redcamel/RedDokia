import type { RedDokiaLayoutSchema } from 'reddokia';
import EmptyContents from './EmptyContents.svelte';

/**
 * [EN] Compare closable groups (`['scratchpad']`, `['main-doc', 'readme-doc']`) that reveal `renderEmptyContents` when all tabs close against a headerless locked preview group (`showHeader: false`, `locked: true`) inside `contents`.
 * [KO] `contents` 안에서 탭을 모두 닫으면 빈 화면(`renderEmptyContents`)으로 전환되는 일반 그룹들(`['scratchpad']`, `['main-doc', 'readme-doc']`)과 탭 바를 숨기고 잠근 고정 프리뷰 그룹(`showHeader: false`, `locked: true`)을 비교합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    children: [
      {
        children: ['scratchpad'],
        size: 220,
      },
      ['main-doc', 'readme-doc'],
      {
        children: ['live-preview'],
        size: 260,
        showHeader: false,
        locked: true,
      },
    ],
    renderEmptyContents: EmptyContents,
  },
};
