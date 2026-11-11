import { createRedDokia } from 'reddokia';
import { step29LayoutSchema } from '../../layoutSchema';
import { step29ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Step 29 CSS-First Themes & Runtime i18n workspace directly into `container`.
 * [KO] Step 29 CSS 변수 기반 테마 및 런타임 다국어(i18n) 워크스페이스를 `container`에 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step29ViewsSchema,
  defaultLayout: step29LayoutSchema,
  showTopBar: true,
  showStatusBar: true,
});
