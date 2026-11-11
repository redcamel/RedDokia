import { createRedDokia } from 'reddokia';
import { step21LayoutSchema } from '../../layoutSchema';
import { step21ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Dynamic Views & Parameterized Templates workspace directly into `container`.
 * [KO] 동적 뷰 등록 및 파라미터화된 템플릿 복제 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step21ViewsSchema,
  defaultLayout: step21LayoutSchema,
  showTopBar: false,
  showStatusBar: false,
  showEdgeBars: false,
});
