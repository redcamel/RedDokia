import { createRedDokia } from 'reddokia';
import { step14LayoutSchema } from '../../layoutSchema';
import { step14ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Pinned Tabs & Horizontal Wheel-Scroll Tab Strip workspace directly into `container`.
 * [KO] 고정 탭(Pinned Tabs) 및 가로 휠 스크롤 탭바 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step14ViewsSchema,
  defaultLayout: step14LayoutSchema,
  showTopBar: false,
  showStatusBar: false,
  showEdgeBars: false,
});
