import { createRedDokia } from 'reddokia';
import { step30LayoutSchema } from '../../layoutSchema';
import { writeResizeStreamDom } from './RszStreamMonitorPanel';
import { step30ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Step 30 120fps Direct-DOM Resize & WAI-ARIA Sash workspace directly into `container`.
 * [KO] Step 30 120fps 직접 DOM 리사이즈 스트림 및 WAI-ARIA 접근성 워크스페이스를 `container`에 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step30ViewsSchema,
  defaultLayout: step30LayoutSchema,
  showTopBar: false,
  showStatusBar: false,
  showEdgeBars: false,
  onViewResize: event => {
    writeResizeStreamDom(event.viewId, event.width, event.height);
  },
});
