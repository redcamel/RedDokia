import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Pin 3 tool windows (`explorer`, `search`, `git`) to `leftEdgeBar` and `inspector` to `rightEdgeBar`.
 * [KO] `leftEdgeBar`에 3개의 툴 윈도우(`explorer`, `search`, `git`)를, `rightEdgeBar`에 `inspector`를 등록합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  leftEdgeBar: ['explorer', 'search', 'git'],
  rightEdgeBar: ['inspector'],
  center: ['editor'],
  bottom: {
    views: ['terminal'],
    size: 160,
  },
};
