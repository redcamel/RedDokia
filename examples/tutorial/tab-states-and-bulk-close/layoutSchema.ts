import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] 2x2 split layout placing pinned, dirty (`●`), badged, and saved tabs side by side for immediate comparison.
 * [KO] 고정(`pinned`), 미저장(`dirty ●`), 배지(`badge`), 일반 저장 탭을 2×2 4분할로 배치해 한눈에 비교합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    type: 'col',
    children: [
      {
        type: 'row',
        children: [['pinned-tab'], ['dirty-tab']],
      },
      {
        type: 'row',
        children: [['badge-tab'], ['saved-tab']],
      },
    ],
  },
};
