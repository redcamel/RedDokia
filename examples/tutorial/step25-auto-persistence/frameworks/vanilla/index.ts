import { createRedDokia } from 'reddokia';
import { step25LayoutSchema } from '../../layoutSchema';
import { step25ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Step 25 Auto-Persistence workspace directly into `container`.
 * [KO] `storageKey`와 `storageVersion`을 설정하여 Step 25 자동 영속화 워크스페이스를 `container`에 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step25ViewsSchema,
  defaultLayout: step25LayoutSchema,
  storageKey: 'reddokia-tutorial-step25',
  storageVersion: 'v1',
  showTopBar: false,
  showStatusBar: false,
  showEdgeBars: false,
});
