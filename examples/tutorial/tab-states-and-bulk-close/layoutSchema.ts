import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Top 2-column split (`pinned`, `dirty ●`) above a full-width `badge` panel for balanced comparison.
 * [KO] 상단 가로 2분할(`pinned`, `dirty ●`)과 하단 `badge` 패널로 3가지 탭 상태를 균형 있게 비교합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    type: 'col',
    children: [
      {
        type: 'row',
        children: [['pinned-tab'], ['dirty-tab']],
      },
      ['badge-tab'],
    ],
  },
};
