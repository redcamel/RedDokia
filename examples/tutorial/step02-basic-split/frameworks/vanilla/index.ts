import { createRedDokiaGrid } from 'reddokia';
import { step02LayoutSchema } from '../../layoutSchema';
import { step02ViewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts a horizontal (`row`) and vertical (`col`) split grid.
 * [KO] 가로(`row`)와 세로(`col`) 분할을 조합한 워크스페이스를 마운트합니다.
 */
export const dock = createRedDokiaGrid(container, {
  views: step02ViewsSchema,
  defaultLayout: step02LayoutSchema,
});
