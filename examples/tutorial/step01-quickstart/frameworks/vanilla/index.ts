import { createRedDokia } from 'reddokia';
import { step01LayoutSchema } from '../../layoutSchema';
import { step01ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the zero-dependency RedDokia core engine directly into `container`.
 * [KO] 외부 프레임워크 의존성 없이 순수 RedDokia 코어 엔진을 `container`에 직접 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step01ViewsSchema,
  defaultLayout: step01LayoutSchema,
  // [EN] Pure grid mode (hide outer chrome bars)
  // [KO] 순수 그리드 모드 (외곽 상단바·상태바·엣지바 숨김)
  showTopBar: false,
  showStatusBar: false,
  showEdgeBars: false,
});
