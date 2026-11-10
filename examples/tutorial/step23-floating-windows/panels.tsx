import React, { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const wrapStyle: React.CSSProperties = {
  height: '100%',
  boxSizing: 'border-box',
  padding: 18,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  display: 'flex',
  flexDirection: 'column',
  gap: 14,
  overflow: 'auto',
  fontSize: 14,
  lineHeight: 1.6
};

const titleStyle: React.CSSProperties = {
  fontSize: 18,
  fontWeight: 700,
  letterSpacing: '-0.015em',
  lineHeight: 1.35,
  color: 'var(--rd-accent-teal)'
};

const subHeadingStyle: React.CSSProperties = {
  fontSize: 16,
  fontWeight: 600,
  lineHeight: 1.4,
  color: 'var(--rd-text-main)'
};

const cardStyle: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: 10,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  display: 'flex',
  flexDirection: 'column',
  gap: 10
};

const monoReadoutStyle: React.CSSProperties = {
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13,
  lineHeight: 1.65,
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-text-main)'
};

const btnStyle: React.CSSProperties = {
  minHeight: 35,
  padding: '8px 14px',
  borderRadius: 8,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  cursor: 'pointer',
  fontSize: 13,
  fontWeight: 600
};

export const FltWorkspacePanel: React.FC<RedDokiaViewRenderProps> = ({ controller, layoutState }) => {
  const floatingGroups = layoutState.floatingGroups ?? [];

  return (
    <div style={wrapStyle}>
      <div style={titleStyle}>Step 23 · Floating Windows</div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button
          type="button"
          style={{ ...btnStyle, background: 'var(--rd-accent)', borderColor: 'var(--rd-accent)', color: '#ffffff' }}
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
            <div style={monoReadoutStyle}>
              {fg.id} · views: [{fg.views.join(', ')}] · {Math.round(fg.width)}×{Math.round(fg.height)} px
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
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
        <div style={{ color: 'var(--rd-text-muted)', fontSize: 14, lineHeight: 1.6 }}>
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
      <strong style={subHeadingStyle}>Inspector A · PostFX</strong>
      <label
        style={{
          ...cardStyle,
          fontSize: 14,
          lineHeight: 1.6,
          color: 'var(--rd-text-muted)',
          cursor: 'pointer'
        }}
      >
        <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Exposure</span>
          <strong style={monoReadoutStyle}>{exposure.toFixed(1)}</strong>
        </span>
        <input
          type="range"
          min={0}
          max={3}
          step={0.1}
          value={exposure}
          onChange={e => setExposure(Number(e.target.value))}
          style={{ width: '100%', cursor: 'pointer' }}
        />
      </label>
    </div>
  );
};

export const FltInspectorBPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={wrapStyle}>
    <strong style={subHeadingStyle}>Inspector B · Telemetry</strong>
    <div style={{ ...cardStyle, ...monoReadoutStyle, color: 'var(--rd-text-muted)' }}>
      Viewport: <strong style={{ color: 'var(--rd-text-main)' }}>{Math.round(width)} × {Math.round(height)} px</strong>
    </div>
  </div>
);
