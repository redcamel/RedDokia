import { createRedDokia } from 'reddokia';
import { step27LayoutSchema } from '../../layoutSchema';
import { step27ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Step 27 Layout Time Machine workspace directly into `container`.
 * [KO] Step 27 레이아웃 타임머신 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step27ViewsSchema,
  defaultLayout: step27LayoutSchema,
  showTopBar: false,
  showStatusBar: false,
});
