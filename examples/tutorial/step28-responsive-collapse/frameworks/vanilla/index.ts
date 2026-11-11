import { createRedDokia } from 'reddokia';
import { step28LayoutSchema } from '../../layoutSchema';
import { step28ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Step 28 Responsive Auto-Collapse workspace directly into `container`.
 * [KO] `responsiveCollapse` 옵션을 활성화하여 Step 28 반응형 자동 접힘 워크스페이스를 `container`에 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step28ViewsSchema,
  defaultLayout: step28LayoutSchema,
  responsiveCollapse: true,
  showTopBar: false,
  showStatusBar: false,
});
