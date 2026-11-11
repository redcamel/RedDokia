import { createRedDokia } from 'reddokia';
import { step24LayoutSchema } from '../../layoutSchema';
import { step24ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Step 24 Multi-Monitor Popout Portal workspace directly into `container`.
 * [KO] Step 24 다중 모니터 팝아웃 포털 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step24ViewsSchema,
  defaultLayout: step24LayoutSchema,
  showTopBar: false,
  showStatusBar: false,
  showEdgeBars: false,
});
