import { createRedDokiaGrid } from 'reddokia';
import { step03LayoutSchema } from '../../layoutSchema';
import { step03ViewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts a 2×2 quad grid with 2D center intersection (+) resizing.
 * [KO] 중앙 십자(+) 교차점으로 4개 패널을 동시에 조절하는 2×2 4분할 그리드를 마운트합니다.
 */
export const dock = createRedDokiaGrid(container, {
  views: step03ViewsSchema,
  defaultLayout: step03LayoutSchema,
});
