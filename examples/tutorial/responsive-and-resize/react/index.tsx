import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { writeResizeStreamDom } from './ResizeStreamPanel';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Combines responsive sidebar auto-collapse (`responsiveCollapse: true`) with real-time `onViewResize` telemetry.
 * [KO] 화면 폭 축소 시 사이드바 자동 접힘(`responsiveCollapse: true`)과 실시간 리사이즈 스트림(`onViewResize`)을 함께 시연합니다.
 */
export function eExample() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
      showEdgeBars={true}
      responsiveCollapse={{ rightCollapseWidth: 920, leftCollapseWidth: 680 }}
      onViewResize={event =>
        writeResizeStreamDom(event.viewId, event.width, event.height)
      }
    />
  );
}

export default eExample;
