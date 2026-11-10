import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { panelStyles } from '../../components/panelStyles';

const KIOSK_PANEL_STYLE: React.CSSProperties = {
  ...panelStyles.rootBetween,
  background: 'var(--rd-panel-bg)',
};

const KIOSK_BODY_STYLE: React.CSSProperties = {
  ...panelStyles.body,
  marginTop: 6,
};

export const HlControlPanel: React.FC<RedDokiaViewRenderProps> = ({ geometry, controller }) => {
  const kioskNode = geometry.groupRects['hl-kiosk-group']?.node;
  const showHeader = kioskNode?.showHeader !== false;
  const locked = Boolean(kioskNode?.locked);

  return (
    <div style={panelStyles.rootBetween}>
      <div>
        <div>
          <span style={panelStyles.badgeTeal}>HEADERLESS &amp; LOCKED CHROME</span>
        </div>
        <h4 style={panelStyles.titleSpaced}>Runtime Group Guard Controls</h4>
        <p style={panelStyles.body}>
          Try dragging <code style={panelStyles.inlineCode}>DraggableTab.tsx</code> onto the right pane — while <code style={panelStyles.inlineCode}>locked: true</code>, drop zones are rejected.
        </p>
      </div>
      <div style={panelStyles.row}>
        <button
          type="button"
          style={panelStyles.btnMono}
          onClick={() => controller.setGroupOptions('hl-kiosk-group', { showHeader: !showHeader })}
        >
          showHeader: {String(showHeader)}
        </button>
        <button
          type="button"
          style={panelStyles.btnMono}
          onClick={() => controller.setGroupOptions('hl-kiosk-group', { locked: !locked })}
        >
          locked: {String(locked)}
        </button>
      </div>
    </div>
  );
};

export const HlExtraTabPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={panelStyles.rootBetween}>
    <div>
      <div>
        <span style={panelStyles.badgeAccent}>DRAG TEST TAB</span>
      </div>
      <h4 style={panelStyles.titleSpaced}>Draggable Test View</h4>
      <p style={panelStyles.body}>
        Drag this tab header over the right Kiosk group ({Math.round(width)} × {Math.round(height)}px) to test lock protection.
      </p>
    </div>
  </div>
);

export const HlKioskTelemetryPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, geometry }) => {
  const kioskNode = geometry.groupRects['hl-kiosk-group']?.node;
  return (
    <div style={KIOSK_PANEL_STYLE}>
      <div style={panelStyles.rowBetween}>
        <span style={panelStyles.badgeSuccess}>● KIOSK TELEMETRY FEED</span>
        <span style={panelStyles.badgeWarning}>{kioskNode?.locked ? 'LOCKED' : 'UNLOCKED'}</span>
      </div>
      <div>
        <div style={panelStyles.heroBounds}>
          {Math.round(width)} × {Math.round(height)}px
        </div>
        <p style={KIOSK_BODY_STYLE}>
          100% full-bleed viewport height with <code style={panelStyles.inlineCode}>showHeader: false</code>.
        </p>
      </div>
    </div>
  );
};
