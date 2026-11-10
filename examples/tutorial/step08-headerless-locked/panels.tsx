import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const PANEL_STYLE: React.CSSProperties = {
  height: '100%',
  padding: 18,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: 14,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  overflow: 'auto',
};

const KIOSK_PANEL_STYLE: React.CSSProperties = {
  ...PANEL_STYLE,
  background: 'var(--rd-panel-bg)',
};

const BADGE_BASE_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 26,
  padding: '4px 10px',
  borderRadius: 6,
  fontSize: 12,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
};

const BADGE_TEAL_STYLE: React.CSSProperties = { ...BADGE_BASE_STYLE, color: 'var(--rd-accent-teal)' };
const BADGE_ACCENT_STYLE: React.CSSProperties = { ...BADGE_BASE_STYLE, color: 'var(--rd-accent)' };
const BADGE_SUCCESS_STYLE: React.CSSProperties = { ...BADGE_BASE_STYLE, color: 'var(--rd-color-success)' };
const BADGE_WARN_STYLE: React.CSSProperties = { ...BADGE_BASE_STYLE, color: 'var(--rd-color-warning)' };

const TITLE_STYLE: React.CSSProperties = {
  margin: '10px 0 6px',
  fontSize: 18,
  fontWeight: 700,
  letterSpacing: '-0.015em',
  lineHeight: 1.35,
};

const BODY_STYLE: React.CSSProperties = {
  margin: 0,
  fontSize: 14,
  lineHeight: 1.6,
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-text-muted)',
};

const INLINE_CODE_STYLE: React.CSSProperties = {
  fontSize: 13,
  fontFamily: 'var(--rd-font-mono)',
  color: 'var(--rd-text-main)',
};

const KIOSK_BOUNDS_STYLE: React.CSSProperties = {
  fontSize: 24,
  fontWeight: 800,
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-accent)',
};

const BTN_STYLE: React.CSSProperties = {
  minHeight: 34,
  padding: '8px 14px',
  borderRadius: 8,
  fontSize: 13,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  cursor: 'pointer',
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
        <div>
          <span style={BADGE_TEAL_STYLE}>HEADERLESS &amp; LOCKED CHROME</span>
        </div>
        <h4 style={TITLE_STYLE}>Runtime Group Guard Controls</h4>
        <p style={BODY_STYLE}>
          Try dragging <code style={INLINE_CODE_STYLE}>DraggableTab.tsx</code> onto the right pane — while <code style={INLINE_CODE_STYLE}>locked: true</code>, drop zones are rejected.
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
      <div>
        <span style={BADGE_ACCENT_STYLE}>DRAG TEST TAB</span>
      </div>
      <h4 style={TITLE_STYLE}>Draggable Test View</h4>
      <p style={BODY_STYLE}>
        Drag this tab header over the right Kiosk group ({Math.round(width)} × {Math.round(height)}px) to test lock protection.
      </p>
    </div>
  </div>
);

export const HlKioskTelemetryPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, geometry }) => {
  const kioskNode = geometry.groupRects['hl-kiosk-group']?.node;
  return (
    <div style={KIOSK_PANEL_STYLE}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <span style={BADGE_SUCCESS_STYLE}>● KIOSK TELEMETRY FEED</span>
        <span style={BADGE_WARN_STYLE}>{kioskNode?.locked ? 'LOCKED' : 'UNLOCKED'}</span>
      </div>
      <div>
        <div style={KIOSK_BOUNDS_STYLE}>
          {Math.round(width)} × {Math.round(height)}px
        </div>
        <p style={{ ...BODY_STYLE, marginTop: 6 }}>
          100% full-bleed viewport height with <code style={INLINE_CODE_STYLE}>showHeader: false</code>.
        </p>
      </div>
    </div>
  );
};
