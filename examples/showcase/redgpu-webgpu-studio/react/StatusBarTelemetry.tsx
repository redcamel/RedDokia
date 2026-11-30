import { useEffect, useRef } from 'react';
import type { RedDokiaSlotRenderProps } from 'reddokia/react';
import '../redgpuStudio.css';
import { bindStatusBarFrameElements, useStudioState } from '../studioState';

/**
 * [EN] Custom StatusBar right-side telemetry slot (`statusBar.right`) displaying live RedGPU WebGPU status, 0-Unmount count, and frame counter.
 * [KO] 하단 상태바 우측 슬롯(`statusBar.right`)에 실시간 RedGPU WebGPU 상태, 0-Unmount 카운트, 프레임 카운터를 표시하는 컴포넌트입니다.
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
    <div className="rg-status-root">
      <span
        data-testid="redgpu-context-badge"
        className="rg-status-badge rg-status-badge--alive"
      >
        <span className="rg-status-dot" />
        {studio.gpuAlive ? 'RedGPU WebGPU: ALIVE' : 'RedGPU Loading...'}
      </span>

      <span
        data-testid="redgpu-mount-badge"
        className="rg-status-badge rg-status-badge--mounts"
      >
        Mounts: {studio.mountCount} · Unmounts: {studio.unmountCount}
      </span>

      <span className="rg-status-badge rg-status-badge--frame">
        Frame:{' '}
        <span
          ref={frameElRef}
          data-testid="redgpu-frame-counter"
          className="rg-status-frame-num"
        >
          #0
        </span>{' '}
        ·{' '}
        <span ref={fpsElRef} className="rg-status-fps">
          60 FPS
        </span>
      </span>
    </div>
  );
}
