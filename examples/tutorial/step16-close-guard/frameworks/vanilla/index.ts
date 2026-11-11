import { createRedDokia } from 'reddokia';
import { step16LayoutSchema } from '../../layoutSchema';
import { step16ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Async Close Guard (`onBeforeCloseView`) workspace directly into `container`.
 * [KO] 비동기 탭 닫기 보호(`onBeforeCloseView`) 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step16ViewsSchema,
  defaultLayout: step16LayoutSchema,
  showTopBar: false,
  showStatusBar: false,
  showEdgeBars: false,
  // [EN] Intercept tab closure with an async boolean or Promise<boolean> guard
  // [KO] 탭이 닫히기 직전 boolean 또는 Promise<boolean>을 반환하여 닫기 여부를 결정
  onBeforeCloseView: async (viewId, viewSpec) => {
    if (!viewSpec?.dirty) return true;
    return window.confirm(
      `Discard unsaved changes in "${viewSpec.title || viewId}"?`
    );
  },
});
