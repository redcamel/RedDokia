import { RedDokia } from 'reddokia/react';
import { step30LayoutSchema } from '../../layoutSchema';
import { writeResizeStreamDom } from './RszStreamMonitorPanel';
import { step30ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Step 30 120fps Direct-DOM Resize & WAI-ARIA Sash workspace in React.
 * [KO] React 환경에서 Step 30 120fps 직접 DOM 리사이즈 스트림 및 WAI-ARIA 접근성 워크스페이스를 렌더링합니다.
 */
export function Step30ResizeA11yExample() {
  return (
    <RedDokia
      views={step30ViewsSchema}
      defaultLayout={step30LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      // [EN] Stream 120fps resize coordinates directly to DOM without triggering React state
      // [KO] React 상태 리렌더링 없이 120fps 리사이즈 좌표를 DOM에 직접 스트리밍
      onViewResize={event => {
        writeResizeStreamDom(event.viewId, event.width, event.height);
      }}
    />
  );
}

export default Step30ResizeA11yExample;
