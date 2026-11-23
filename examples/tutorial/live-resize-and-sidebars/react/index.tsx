import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { writeResizeStreamDom } from './ResizeStreamPanel';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Combines side panel toggle (`toggleSidePanel`) with real-time `onViewResize` telemetry.
 * [KO] 사이드 패널 토글(`toggleSidePanel`)과 실시간 리사이즈 스트림(`onViewResize`)을 함께 시연합니다.
 */
export default function App() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}      onViewResize={event =>
        writeResizeStreamDom(event.viewId, event.width, event.height)
      }
    />
  );
}

