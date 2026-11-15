import { RedDokia } from 'reddokia';
import { step02LayoutSchema } from '../layoutSchema';
import { step02ViewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts a 2×2 multi-split grid with a 4-way center (+) resize intersection directly into `container`.
 * [KO] 2×2 다중 분할 그리드와 정중앙 십자(+) 4방향 동시 리사이즈를 `container`에 직접 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: step02ViewsSchema,
  layout: step02LayoutSchema,
});
