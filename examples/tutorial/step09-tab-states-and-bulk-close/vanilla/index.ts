import { RedDokia } from 'reddokia';
import { step09LayoutSchema } from '../layoutSchema';
import { step09ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Pinned Tabs (`pinned`), Dirty Indicator (`dirty`), Live Badges (`badge`), and Bulk Close (`closeSavedViews`) workspace into `container`.
 * [KO] 고정 탭(`pinned`), 미저장 도트(`dirty`), 실시간 배지(`badge`), 일괄 닫기(`closeSavedViews`) 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const instance = new RedDokia(container, {
  views: step09ViewsSchema,
  layout: step09LayoutSchema,
});
