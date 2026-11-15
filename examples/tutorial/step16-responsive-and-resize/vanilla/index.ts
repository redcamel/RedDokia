import { RedDokia } from 'reddokia';
import { step16LayoutSchema } from '../layoutSchema';
import { writeResizeStreamDom } from './ResizeStreamPanel';
import { step16ViewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Step 16 Responsive Auto-Collapse & Live Resize workspace.
 * [KO] 반응형 사이드바 자동 접힘(`responsiveCollapse: true`)과 실시간 리사이즈 콜백(`onViewResize`)을 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: step16ViewsSchema,
  layout: step16LayoutSchema,
  showEdgeBars: true,
  responsiveCollapse: { rightCollapseWidth: 920, leftCollapseWidth: 680 },
  onViewResize: event => {
    writeResizeStreamDom(event.viewId, event.width, event.height);
  },
});
