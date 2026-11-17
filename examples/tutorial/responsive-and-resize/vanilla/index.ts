import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { writeResizeStreamDom } from './ResizeStreamPanel';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Responsive Auto-Collapse (`responsiveCollapse`) & Live Resize (`onViewResize`) workspace.
 * [KO] 반응형 사이드바 자동 접힘(`responsiveCollapse`)과 실시간 리사이즈 콜백(`onViewResize`)을 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
  responsiveCollapse: { rightCollapseWidth: 920, leftCollapseWidth: 680 },
  onViewResize: event => {
    writeResizeStreamDom(event.viewId, event.width, event.height);
  },
});
