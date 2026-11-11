import React, { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

const stackCardStyle: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: '10px',
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px'
};

const monoReadoutStyle: React.CSSProperties = {
  fontSize: '13px',
  lineHeight: 1.6,
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-text-main)'
};

const sliderLabelStyle: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: '10px',
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  color: 'var(--rd-text-muted)',
  cursor: 'pointer'
};

const rangeInputStyle: React.CSSProperties = {
  width: '100%',
  cursor: 'pointer'
};

const mutedMonoCardStyle: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: '10px',
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: '13px',
  lineHeight: 1.65,
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-text-muted)'
};

const mainTextStyle: React.CSSProperties = {
  color: 'var(--rd-text-main)'
};

export const FltWorkspacePanel: React.FC<RedDokiaViewRenderProps> = ({ controller, layoutState }) => {
  const floatingGroups = layoutState.floatingGroups ?? [];

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-title rd-panel-title--teal">Step 23 · Floating Windows</div>
      <div className="rd-panel-row">
        <button
          type="button"
          className="rd-panel-btn rd-panel-btn--primary"
          onClick={() => controller.floatView('flt-inspector-a', { left: 60, top: 50, width: 320, height: 220 })}
        >
          floatView(&apos;flt-inspector-a&apos;)
        </button>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.floatGroup('flt-tool-dock', { left: 90, top: 70, width: 360, height: 240 })}
        >
          floatGroup(&apos;flt-tool-dock&apos;)
        </button>
      </div>

      {floatingGroups.length > 0 ? (
        floatingGroups.map(fg => (
          <div key={fg.id} style={stackCardStyle}>
            <div style={monoReadoutStyle}>
              {fg.id} · views: [{fg.views.join(', ')}] · {Math.round(fg.width)}×{Math.round(fg.height)} px
            </div>
            <div className="rd-panel-row">
              <button type="button" className="rd-panel-btn" onClick={() => controller.toggleFloatingCollapse(fg.id)}>
                {fg.collapsed ? 'Expand' : 'Roll-up'}
              </button>
              <button type="button" className="rd-panel-btn" onClick={() => controller.toggleFloatingMaximize(fg.id)}>
                {fg.maximized ? 'Restore' : 'Maximize'}
              </button>
              <button type="button" className="rd-panel-btn" onClick={() => controller.redockFloatingGroup(fg.id)}>
                Redock to Grid
              </button>
            </div>
          </div>
        ))
      ) : (
        <div className="rd-panel-body">
          No active floating windows. Click a button above or hold Alt while dragging a tab!
        </div>
      )}
    </div>
  );
};

export const FltInspectorAPanel: React.FC<RedDokiaViewRenderProps> = () => {
  const [exposure, setExposure] = useState(1.2);
  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">Inspector A · PostFX</strong>
      <label style={sliderLabelStyle}>
        <span className="rd-panel-row-between">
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
          style={rangeInputStyle}
        />
      </label>
    </div>
  );
};

export const FltInspectorBPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div className="rd-panel-root">
    <strong className="rd-panel-subheading">Inspector B · Telemetry</strong>
    <div style={mutedMonoCardStyle}>
      Viewport: <strong style={mainTextStyle}>{Math.round(width)} × {Math.round(height)} px</strong>
    </div>
  </div>
);
