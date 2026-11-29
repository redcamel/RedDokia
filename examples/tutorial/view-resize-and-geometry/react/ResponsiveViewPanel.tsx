import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Lightweight responsive viewport panel driven directly by `width`, `height`, `active`, and `visible` props.
 * [KO] `width`, `height`, `active`, `visible` props만으로 실시간 크기와 브레이크포인트를 표시하는 반응형 패널입니다.
 */
export default function ResponsiveViewPanel({
  width,
  height,
  active,
  visible,
}: RedDokiaViewRenderProps) {
  const w = Math.round(width);
  const h = Math.round(height);
  const mode = w < 360 ? 'Compact' : w < 600 ? 'Standard' : 'Wide';
  const modeColor = w < 360 ? '#f59e0b' : w < 600 ? '#3b82f6' : '#10b981';

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        padding: 18,
        lineHeight: 1.65,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <h3 style={{ margin: '0 0 8px' }}>
        Responsive Viewport — <span style={{ color: modeColor }}>{mode}</span>
      </h3>
      <p style={{ margin: '0 0 12px', opacity: 0.85 }}>
        <code>RedDokiaViewRenderProps</code> automatically injects{' '}
        <code>width</code>, <code>height</code>, <code>active</code>, and{' '}
        <code>visible</code> — currently <strong>{w} × {h}px</strong> (active:{' '}
        <strong>{String(active)}</strong>, visible:{' '}
        <strong>{String(visible !== false)}</strong>).
      </p>
      <div
        style={{
          flex: 1,
          minHeight: 0,
          marginBottom: 10,
          borderRadius: 8,
          border: `1px dashed ${modeColor}`,
          background: 'var(--rd-group-header-bg)',
          color: 'var(--rd-text-main)',
          display: 'grid',
          placeItems: 'center',
          textAlign: 'center',
          padding: 16,
        }}
      >
        <div>
          <div style={{ fontSize: 24, fontWeight: 700, color: modeColor }}>
            {w} × {h}px
          </div>
          <div style={{ fontSize: 13, opacity: 0.75, marginTop: 4 }}>
            Breakpoint: {mode} (&lt;360 Compact · &lt;600 Standard · ≥600 Wide)
          </div>
        </div>
      </div>
      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Try dragging the center divider left and right to cross the 360px and
        600px breakpoints.
      </p>
    </div>
  );
}
