import { createRedDokia } from 'reddokia';
import { step20LayoutSchema } from '../../layoutSchema';
import { step20ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the External Controller workspace and exposes `instance.controller` for host app toolbars.
 * [KO] 워크스페이스를 마운트하고 외부 호스트 툴바에서 사용할 `instance.controller` 핸들을 노출합니다.
 */
export const instance = createRedDokia(container, {
  views: step20ViewsSchema,
  defaultLayout: step20LayoutSchema,
  showTopBar: false,
  showStatusBar: false,
  showEdgeBars: false,
});
