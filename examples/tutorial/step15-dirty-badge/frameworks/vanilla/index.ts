import { createRedDokia } from 'reddokia';
import { step15LayoutSchema } from '../../layoutSchema';
import { step15ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Dirty Indicator (`●`) & Dynamic Tab Badges workspace directly into `container`.
 * [KO] 탭 미저장 표시(`●`) 및 동적 알림 배지 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step15ViewsSchema,
  defaultLayout: step15LayoutSchema,
  showTopBar: false,
  showStatusBar: false,
  showEdgeBars: false,
});
