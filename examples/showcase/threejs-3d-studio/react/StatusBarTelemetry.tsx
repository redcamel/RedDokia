import { useEffect, useRef } from 'react';
import type { RedDokiaSlotRenderProps } from 'reddokia/react';
import '../threejsStudio.css';
import { bindStatusBarFrameElements, useStudioState } from '../studioState';

/**
 * [EN] Custom StatusBar right-side telemetry slot (`statusBar.right`) displaying live Three.js WebGL2 status, 0-Unmount count, and frame counter.
 * [KO] 하단 상태바 우측 슬롯(`statusBar.right`)에 실시간 Three.js WebGL2 상태, 0-Unmount 카운트, 프레임 카운터를 표시하는 컴포넌트입니다.
 */
export default function StatusBarTelemetry(
  _props: RedDokiaSlotRenderProps
) {
  const studio = useStudioState();
  const frameElRef = useRef<HTMLSpanElement | null>(null);
  const fpsElRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    bindStatusBarFrameElements(frameElRef.current, fpsElRef.current);
    return () => bindStatusBarFrameElements(null, null);
  }, []);

  return (
    <div className="tj-status-root">
      <span
        data-testid="threejs-context-badge"
        className="tj-status-badge tj-status-badge--alive"
      >
        <span className="tj-status-dot" />
        {studio.gpuAlive ? 'Three.js WebGL2: ALIVE' : 'Three.js Loading...'}
      </span>

      <span
        data-testid="threejs-mount-badge"
        className="tj-status-badge tj-status-badge--mounts"
      >
        Mounts: {studio.mountCount} · Unmounts: {studio.unmountCount}
      </span>

      <span className="tj-status-badge tj-status-badge--frame">
        Frame:{' '}
        <span
          ref={frameElRef}
          data-testid="threejs-frame-counter"
          className="tj-status-frame-num"
        >
          #0
        </span>{' '}
        ·{' '}
        <span ref={fpsElRef} className="tj-status-fps">
          60 FPS
        </span>
      </span>
    </div>
  );
}
