import { createRedDokia } from 'reddokia';
import { step11LayoutSchema } from '../../layoutSchema';
import { step11ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the 5-Zone Compass Docking & Root-Edge Split workspace directly into `container`.
 * [KO] 5-Zone 나침반 도킹 및 루트 외곽 분할 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step11ViewsSchema,
  defaultLayout: step11LayoutSchema,
  showTopBar: false,
  showStatusBar: false,
  showEdgeBars: false,
});
