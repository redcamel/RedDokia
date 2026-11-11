import { createRedDokia } from 'reddokia';
import { step23LayoutSchema } from '../../layoutSchema';
import { step23ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Floating Windows workspace directly into `container`.
 * [KO] 플로팅 윈도우 분리 및 재도킹 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step23ViewsSchema,
  defaultLayout: step23LayoutSchema,
  showTopBar: false,
  showStatusBar: false,
  showEdgeBars: false,
});
