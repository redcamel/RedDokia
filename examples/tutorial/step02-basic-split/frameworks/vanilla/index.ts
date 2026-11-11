import { createRedDokia } from 'reddokia';
import { step02LayoutSchema } from '../../layoutSchema';
import { step02ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the nested Row/Col split workspace directly into `container`.
 * [KO] 가로(row)·세로(col) 중첩 분할 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step02ViewsSchema,
  defaultLayout: step02LayoutSchema,
  showTopBar: false,
  showStatusBar: false,
  showEdgeBars: false,
});
