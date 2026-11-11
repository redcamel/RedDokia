import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

const KIOSK_PANEL_STYLE: React.CSSProperties = {
  height: '100%',
  boxSizing: 'border-box',
  padding: '18px',
  color: 'var(--rd-text-main)',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: '14px',
  overflow: 'auto',
  fontSize: '14px',
  lineHeight: 1.6,
  background: 'var(--rd-panel-bg)',
};

const KIOSK_BODY_STYLE: React.CSSProperties = {
  margin: 0,
  fontSize: '14px',
  lineHeight: 1.6,
  color: 'var(--rd-text-muted)',
  fontVariantNumeric: 'tabular-nums',
  marginTop: 6,
};

export const HlControlPanel: React.FC<RedDokiaViewRenderProps> = ({ geometry, controller }) => {
  const kioskNode = geometry.groupRects['hl-kiosk-group']?.node;
  const showHeader = kioskNode?.showHeader !== false;
  const locked = Boolean(kioskNode?.locked);

  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span className="rd-panel-badge rd-panel-badge--teal">HEADERLESS &amp; LOCKED CHROME</span>
        </div>
        <h4 className="rd-panel-title rd-panel-title--spaced">Runtime Group Guard Controls</h4>
        <p className="rd-panel-body">
          Try dragging <code className="rd-panel-inline-code">DraggableTab.tsx</code> onto the right pane — while <code className="rd-panel-inline-code">locked: true</code>, drop zones are rejected.
        </p>
      </div>
      <div className="rd-panel-row">
        <button
          type="button"
          className="rd-panel-btn rd-panel-btn--mono"
          onClick={() => controller.setGroupOptions('hl-kiosk-group', { showHeader: !showHeader })}
        >
          showHeader: {String(showHeader)}
        </button>
        <button
          type="button"
          className="rd-panel-btn rd-panel-btn--mono"
          onClick={() => controller.setGroupOptions('hl-kiosk-group', { locked: !locked })}
        >
          locked: {String(locked)}
        </button>
      </div>
    </div>
  );
};

export const HlExtraTabPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div className="rd-panel-root rd-panel-root--between">
    <div>
      <div>
        <span className="rd-panel-badge rd-panel-badge--accent">DRAG TEST TAB</span>
      </div>
      <h4 className="rd-panel-title rd-panel-title--spaced">Draggable Test View</h4>
      <p className="rd-panel-body">
        Drag this tab header over the right Kiosk group ({Math.round(width)} × {Math.round(height)}px) to test lock protection.
      </p>
    </div>
  </div>
);

export const HlKioskTelemetryPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, geometry }) => {
  const kioskNode = geometry.groupRects['hl-kiosk-group']?.node;
  return (
    <div style={KIOSK_PANEL_STYLE}>
      <div className="rd-panel-row-between">
        <span className="rd-panel-badge rd-panel-badge--success">● KIOSK TELEMETRY FEED</span>
        <span className="rd-panel-badge rd-panel-badge--warning">{kioskNode?.locked ? 'LOCKED' : 'UNLOCKED'}</span>
      </div>
      <div>
        <div className="rd-panel-hero">
          {Math.round(width)} × {Math.round(height)}px
        </div>
        <p style={KIOSK_BODY_STYLE}>
          100% full-bleed viewport height with <code className="rd-panel-inline-code">showHeader: false</code>.
        </p>
      </div>
    </div>
  );
};
