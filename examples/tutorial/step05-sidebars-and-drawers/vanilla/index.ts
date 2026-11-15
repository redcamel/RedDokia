import { RedDokia } from 'reddokia';
import { step05LayoutSchema } from '../layoutSchema';
import { step05ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts an IDE workspace combining EdgeBar push sidebars (`left`, `bottom`) and a Slide-Over Drawer (`right-top`) directly into `container`.
 * [KO] EdgeBar 화면 분할 사이드바(`left`, `bottom`)와 오버레이 슬라이드 드로어(`right-top`)를 함께 사용하는 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const instance = new RedDokia(container, {
  views: step05ViewsSchema,
  layout: step05LayoutSchema,
  showEdgeBars: true,
  edgeDrawerSlots: ['right-top'],
});
