import { RedDokia } from 'reddokia';
import { step14LayoutSchema } from '../layoutSchema';
import { step14ViewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Step 14 Multi-Monitor OS Browser Window Popout workspace.
 * [KO] 탭 또는 그룹을 독립 OS 브라우저 창으로 분리(`popoutView`, `popoutGroup`)하는 워크스페이스를 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: step14ViewsSchema,
  layout: step14LayoutSchema,
});
