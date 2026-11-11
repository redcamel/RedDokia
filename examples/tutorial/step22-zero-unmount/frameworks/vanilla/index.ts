import { createRedDokia } from 'reddokia';
import { step22LayoutSchema } from '../../layoutSchema';
import { step22ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Zero-Unmount Keep-Alive & Eager/Lazy Mount workspace directly into `container`.
 * [KO] 무언마운트(Zero-Unmount) 호스트 보존 및 Eager/Lazy 마운트 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step22ViewsSchema,
  defaultLayout: step22LayoutSchema,
  showTopBar: false,
  showStatusBar: false,
  showEdgeBars: false,
});
