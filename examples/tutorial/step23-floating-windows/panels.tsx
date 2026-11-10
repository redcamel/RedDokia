import React, { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const wrapStyle: React.CSSProperties = {
  height: '100%',
  boxSizing: 'border-box',
  padding: 14,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
  overflow: 'auto',
  fontSize: 13
};

const cardStyle: React.CSSProperties = {
  padding: 10,
  borderRadius: 6,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  display: 'flex',
  flexDirection: 'column',
  gap: 8
};

const btnStyle: React.CSSProperties = {
  padding: '6px 10px',
  borderRadius: 6,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  cursor: 'pointer',
  fontSize: 12,
  fontWeight: 600
};

export const FltWorkspacePanel: React.FC<RedDokiaViewRenderProps> = ({ controller, layoutState }) => {
  const floatingGroups = layoutState.floatingGroups ?? [];

  return (
    <div style={wrapStyle}>
      <div style={{ fontWeight: 700, color: 'var(--rd-accent-teal)' }}>Step 23 · Floating Windows</div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
          style={{ ...btnStyle, background: 'var(--rd-accent)', borderColor: 'var(--rd-accent)', color: '#fff' }}
          onClick={() => controller.floatView('flt-inspector-a', { left: 60, top: 50, width: 320, height: 220 })}
        >
          floatView(&apos;flt-inspector-a&apos;)
        </button>
        <button
          type="button"
          style={btnStyle}
          onClick={() => controller.floatGroup('flt-tool-dock', { left: 90, top: 70, width: 360, height: 240 })}
        >
          floatGroup(&apos;flt-tool-dock&apos;)
        </button>
      </div>

      {floatingGroups.length > 0 ? (
        floatingGroups.map(fg => (
          <div key={fg.id} style={cardStyle}>
            <div style={{ fontFamily: 'var(--rd-font-mono)', fontSize: 11 }}>
              {fg.id} · views: [{fg.views.join(', ')}] · {Math.round(fg.width)}x{Math.round(fg.height)}
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <button type="button" style={btnStyle} onClick={() => controller.toggleFloatingCollapse(fg.id)}>
                {fg.collapsed ? 'Expand' : 'Roll-up'}
              </button>
              <button type="button" style={btnStyle} onClick={() => controller.toggleFloatingMaximize(fg.id)}>
                {fg.maximized ? 'Restore' : 'Maximize'}
              </button>
              <button type="button" style={btnStyle} onClick={() => controller.redockFloatingGroup(fg.id)}>
                Redock to Grid
              </button>
            </div>
          </div>
        ))
      ) : (
        <div style={{ color: 'var(--rd-text-muted)', fontSize: 12 }}>
          No active floating windows. Click a button above or hold Alt while dragging a tab!
        </div>
      )}
    </div>
  );
};

export const FltInspectorAPanel: React.FC<RedDokiaViewRenderProps> = () => {
  const [exposure, setExposure] = useState(1.2);
  return (
    <div style={wrapStyle}>
      <strong>Inspector A · PostFX</strong>
      <label style={{ fontSize: 12, color: 'var(--rd-text-muted)' }}>
        Exposure: {exposure.toFixed(1)}
        <input type="range" min={0} max={3} step={0.1} value={exposure} onChange={e => setExposure(Number(e.target.value))} style={{ width: '100%' }} />
      </label>
    </div>
  );
};

export const FltInspectorBPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={wrapStyle}>
    <strong>Inspector B · Telemetry</strong>
    <div style={{ fontFamily: 'var(--rd-font-mono)', fontSize: 12, color: 'var(--rd-text-muted)' }}>
      Viewport: {Math.round(width)} × {Math.round(height)} px
    </div>
  </div>
);
