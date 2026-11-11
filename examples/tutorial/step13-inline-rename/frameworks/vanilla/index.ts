import { createRedDokia } from 'reddokia';
import { step13LayoutSchema } from '../../layoutSchema';
import { step13ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Inline Tab Rename (`F2` / Double-Click) workspace directly into `container`.
 * [KO] 인라인 탭 이름 변경(`F2` / 더블 클릭) 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step13ViewsSchema,
  defaultLayout: step13LayoutSchema,
  showTopBar: false,
  showStatusBar: false,
  showEdgeBars: false,
  onRenameView: (viewId, newTitle) => {
    console.log(`[onRenameView] ${viewId} -> ${newTitle}`);
  },
});
