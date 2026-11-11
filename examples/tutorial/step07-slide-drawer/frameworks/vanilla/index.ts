import { createRedDokia } from 'reddokia';
import { step07LayoutSchema } from '../../layoutSchema';
import { step07ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Slide-Over Overlay Drawer workspace directly into `container`.
 * [KO] `left-top`, `right-top` 슬롯을 오버레이 드로어(`edgeDrawerSlots`)로 구성한 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step07ViewsSchema,
  defaultLayout: step07LayoutSchema,
  edgeDrawerSlots: ['left-top', 'right-top'],
  showTopBar: false,
  showStatusBar: false,
});
