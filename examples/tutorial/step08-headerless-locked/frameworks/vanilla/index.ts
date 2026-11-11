import { createRedDokia } from 'reddokia';
import { step08LayoutSchema } from '../../layoutSchema';
import { step08ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Headerless (`showHeader: false`) & Locked (`locked: true`) Kiosk group workspace directly into `container`.
 * [KO] 헤더리스(`showHeader: false`) 및 잠금(`locked: true`) 그룹 옵션 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step08ViewsSchema,
  defaultLayout: step08LayoutSchema,
  showTopBar: false,
  showStatusBar: false,
  showEdgeBars: false,
});
