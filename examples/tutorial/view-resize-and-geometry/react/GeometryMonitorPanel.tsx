import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Displays live pixel dimensions of all solved views from `geometry.viewRects`.
 * [KO] `geometry.viewRects`에서 계산된 모든 뷰의 실시간 픽셀 크기를 표시하는 모니터 패널입니다.
 */
export default function GeometryMonitorPanel({
  width,
  height,
  geometry,
}: RedDokiaViewRenderProps) {
  const entries = Object.entries(geometry.viewRects);

  return (
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>Geometry Monitor</h3>
      <p style={{ margin: '0 0 10px', opacity: 0.85 }}>
        Inspect solved rects from <code>geometry.viewRects</code> alongside{' '}
        <code>RedDokiaViewRenderProps</code> (<code>width</code>,{' '}
        <code>height</code>, <code>active</code>, <code>visible</code>) — this
        panel is <strong>{Math.round(width)} × {Math.round(height)}px</strong>.
      </p>
      <ul style={{ margin: '0 0 10px', paddingLeft: 18 }}>
        {entries.map(([viewId, viewRect]) => (
          <li key={viewId}>
            <code>{viewId}</code>: {Math.round(viewRect.width)} ×{' '}
            {Math.round(viewRect.height)}px ({viewRect.visible ? 'visible' : 'hidden'})
          </li>
        ))}
      </ul>
      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Try dragging the center sash or switching tabs to watch{' '}
        <code>geometry.viewRects</code> and the external{' '}
        <code>onViewResize</code> bar update in sync.
      </p>
    </div>
  );
}
