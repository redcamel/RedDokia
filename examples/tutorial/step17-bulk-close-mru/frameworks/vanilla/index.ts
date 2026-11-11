import { createRedDokia } from 'reddokia';
import { step17LayoutSchema } from '../../layoutSchema';
import { step17ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Bulk Close & MRU Tab Activation workspace directly into `container`.
 * [KO] 일괄 탭 닫기 및 MRU 포커스 복원 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step17ViewsSchema,
  defaultLayout: step17LayoutSchema,
  showTopBar: false,
  showStatusBar: false,
  showEdgeBars: false,
});
