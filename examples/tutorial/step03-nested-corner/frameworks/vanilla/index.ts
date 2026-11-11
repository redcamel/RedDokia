import { createRedDokia } from 'reddokia';
import { step03LayoutSchema } from '../../layoutSchema';
import { step03ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the 2×2 quad grid workspace directly into `container`.
 * [KO] 2D 교차점(+) 동시 리사이즈를 지원하는 2×2 4분할 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step03ViewsSchema,
  defaultLayout: step03LayoutSchema,
  showTopBar: false,
  showStatusBar: false,
  showEdgeBars: false,
});
