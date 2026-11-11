import { createRedDokia } from 'reddokia';
import { step12LayoutSchema } from '../../layoutSchema';
import { step12ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the VS Code-style Preview Tab vs Permanent Tab Promotion workspace directly into `container`.
 * [KO] VS Code 스타일 프리뷰 탭 및 영구 탭 승격 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step12ViewsSchema,
  defaultLayout: step12LayoutSchema,
  showTopBar: false,
  showStatusBar: false,
  showEdgeBars: false,
});
