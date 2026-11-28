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
        padding: 20,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      <h3 style={{ margin: 0 }}>
        Responsive Viewport — <span style={{ color: modeColor }}>{mode}</span>
      </h3>
      <p style={{ margin: 0, opacity: 0.85 }}>
        Size: <strong>{w} × {h}px</strong> · Active:{' '}
        <strong>{String(active)}</strong> · Visible:{' '}
        <strong>{String(visible !== false)}</strong>
      </p>
      <div
        style={{
          flex: 1,
          minHeight: 0,
          borderRadius: 8,
          border: `1px dashed ${modeColor}`,
          background: 'rgba(15, 18, 24, 0.55)',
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
    </div>
  );
}
