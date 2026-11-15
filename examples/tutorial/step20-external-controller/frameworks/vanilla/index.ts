import { createRedDokiaGrid } from 'reddokia';
import { step20LayoutSchema } from '../../layoutSchema';
import { step20ViewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts the workspace and calls controller methods directly on `dock`.
 * [KO] 반환된 `dock` 인스턴스에서 모든 컨트롤러 메서드를 직접 호출할 수 있습니다.
 */
export const dock = createRedDokiaGrid(container, {
  views: step20ViewsSchema,
  defaultLayout: step20LayoutSchema,
});

// Example external calls:
// dock.focusAdjacentGroup('right');
// dock.moveActiveViewToAdjacentGroup('right');
// dock.toggleMaximizeGroup();
