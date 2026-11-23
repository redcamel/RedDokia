import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { writeResizeStreamDom } from './ResizeStreamPanel';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Side Panel Control (`toggleSidePanel`) & Live Resize (`onViewResize`) workspace.
 * [KO] 사이드 패널 토글(`toggleSidePanel`)과 실시간 리사이즈 콜백(`onViewResize`)을 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,  onViewResize: event => {
    writeResizeStreamDom(event.viewId, event.width, event.height);
  },
});
