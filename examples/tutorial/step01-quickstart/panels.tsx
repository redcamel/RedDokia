import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const PANEL_STYLE: React.CSSProperties = {
  height: '100%',
  padding: 20,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: 14,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  overflow: 'auto',
};

const CARD_STYLE: React.CSSProperties = {
  padding: '12px 14px',
  borderRadius: 8,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
};

const BADGE_STYLE: React.CSSProperties = {
  display: 'inline-block',
  padding: '2px 8px',
  borderRadius: 999,
  fontSize: 11,
  fontFamily: 'var(--rd-font-mono)',
  color: 'var(--rd-accent)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
};

const BTN_STYLE: React.CSSProperties = {
  padding: '6px 12px',
  borderRadius: 6,
  fontSize: 12,
  fontWeight: 600,
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
};

export const WelcomePanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, controller }) => (
  <div style={PANEL_STYLE}>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div><span style={BADGE_STYLE}>STEP 01 · QUICKSTART</span></div>
      <h3 style={{ margin: 0, fontSize: 16 }}>Declarative 2-Pane Workbench</h3>
      <p style={{ margin: 0, fontSize: 12.5, color: 'var(--rd-text-muted)' }}>
        Drag the center sash to resize at 120fps, or drag tabs between groups to re-dock.
      </p>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
      <code style={{ fontSize: 12, color: 'var(--rd-accent-teal)' }}>
        {Math.round(width)} × {Math.round(height)}px
      </code>
      <button type="button" style={BTN_STYLE} onClick={() => controller.equalizeSplit('qs-root')}>
        Equalize 50:50
      </button>
    </div>
  </div>
);

export const LiveBoundsPanel: React.FC<RedDokiaViewRenderProps> = ({ viewId, groupId, width, height, controller }) => (
  <div style={PANEL_STYLE}>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div><span style={BADGE_STYLE}>LIVE GEOMETRY</span></div>
      <div style={CARD_STYLE}>
        <div style={{ fontSize: 11, color: 'var(--rd-text-muted)' }}>Viewport Bounds</div>
        <div style={{ fontSize: 20, fontWeight: 700, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-accent)' }}>
          {Math.round(width)} × {Math.round(height)}px
        </div>
        <div style={{ marginTop: 6, fontSize: 11.5, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-text-muted)' }}>
          view: {viewId} · group: {groupId ?? 'floating'}
        </div>
      </div>
    </div>
    <div>
      <button type="button" style={BTN_STYLE} onClick={() => controller.resetLayout()}>
        Reset Layout
      </button>
    </div>
  </div>
);
