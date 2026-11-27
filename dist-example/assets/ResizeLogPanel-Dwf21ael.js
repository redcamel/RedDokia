var e=`import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Displays live pixel dimensions of all solved views from \`geometry.viewRects\`.
 * [KO] \`geometry.viewRects\`에서 계산된 모든 뷰의 실시간 픽셀 크기를 표시하는 모니터 패널입니다.
 */
export default function ResizeLogPanel({
  width,
  height,
  geometry,
}: RedDokiaViewRenderProps) {
  const entries = Object.entries(geometry.viewRects);

  return (
    <div style={{ padding: 20 }}>
      <h3>Geometry Monitor</h3>
      <p style={{ fontSize: 13, opacity: 0.85 }}>
        Drag the divider between groups to inspect real-time{' '}
        <code>width</code> / <code>height</code> updates and{' '}
        <code>onViewResize</code> callbacks.
      </p>
      <ul>
        <li>
          This panel: <strong>{Math.round(width)} × {Math.round(height)}px</strong>
        </li>
        {entries.map(([viewId, viewRect]) => (
          <li key={viewId}>
            <code>{viewId}</code>: {Math.round(viewRect.width)} ×{' '}
            {Math.round(viewRect.height)}px ({viewRect.visible ? 'visible' : 'hidden'})
          </li>
        ))}
      </ul>
    </div>
  );
}
`;export{e as default};