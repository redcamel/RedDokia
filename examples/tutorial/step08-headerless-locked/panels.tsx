import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const PANEL_STYLE: React.CSSProperties = {
  height: '100%',
  padding: 18,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: 12,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  overflow: 'auto',
};

const BTN_STYLE: React.CSSProperties = {
  padding: '6px 11px',
  borderRadius: 6,
  fontSize: 11.5,
  fontWeight: 600,
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
};

export const HlControlPanel: React.FC<RedDokiaViewRenderProps> = ({ geometry, controller }) => {
  const kioskNode = geometry.groupRects['hl-kiosk-group']?.node;
  const showHeader = kioskNode?.showHeader !== false;
  const locked = Boolean(kioskNode?.locked);

  return (
    <div style={PANEL_STYLE}>
      <div>
        <div style={{ fontSize: 11, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-accent-teal)' }}>
          HEADERLESS &amp; LOCKED CHROME
        </div>
        <h4 style={{ margin: '6px 0', fontSize: 15 }}>Runtime Group Guard Controls</h4>
        <p style={{ margin: 0, fontSize: 12, color: 'var(--rd-text-muted)' }}>
          Try dragging <code>DraggableTab.tsx</code> onto the right pane — while <code>locked: true</code>, drop zones are rejected.
        </p>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
          style={BTN_STYLE}
          onClick={() => controller.setGroupOptions('hl-kiosk-group', { showHeader: !showHeader })}
        >
          showHeader: {String(showHeader)}
        </button>
        <button
          type="button"
          style={BTN_STYLE}
          onClick={() => controller.setGroupOptions('hl-kiosk-group', { locked: !locked })}
        >
          locked: {String(locked)}
        </button>
      </div>
    </div>
  );
};

export const HlExtraTabPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={PANEL_STYLE}>
    <div>
      <div style={{ fontSize: 11, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-accent)' }}>DRAG TEST TAB</div>
      <p style={{ marginTop: 8, fontSize: 12.5, color: 'var(--rd-text-muted)' }}>
        Drag this tab header over the right Kiosk group ({Math.round(width)} × {Math.round(height)}px) to test lock protection.
      </p>
    </div>
  </div>
);

export const HlKioskTelemetryPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, geometry }) => {
  const kioskNode = geometry.groupRects['hl-kiosk-group']?.node;
  return (
    <div style={{ ...PANEL_STYLE, background: 'var(--rd-panel-bg)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 11, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-color-success)' }}>
          ● KIOSK TELEMETRY FEED
        </span>
        <span style={{ fontSize: 11, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-color-warning)' }}>
          {kioskNode?.locked ? 'LOCKED' : 'UNLOCKED'}
        </span>
      </div>
      <div>
        <div style={{ fontSize: 22, fontWeight: 800, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-accent)' }}>
          {Math.round(width)} × {Math.round(height)}px
        </div>
        <div style={{ marginTop: 4, fontSize: 12, color: 'var(--rd-text-muted)' }}>
          100% full-bleed viewport height with <code>showHeader: false</code>.
        </div>
      </div>
    </div>
  );
};
