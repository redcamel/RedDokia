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

const BADGE_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 26,
  padding: '4px 10px',
  borderRadius: 6,
  fontSize: 12,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-accent-teal)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
};

const HERO_WIDTH_STYLE: React.CSSProperties = {
  marginTop: 12,
  fontSize: 24,
  fontWeight: 800,
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-accent)',
};

const BODY_STYLE: React.CSSProperties = {
  margin: '10px 0 0',
  fontSize: 14,
  lineHeight: 1.6,
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-text-muted)',
};

const BTN_STYLE: React.CSSProperties = {
  minHeight: 34,
  padding: '8px 14px',
  borderRadius: 8,
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
};

export const DrawerViewportPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, controller }) => (
  <div style={PANEL_STYLE}>
    <div>
      <div>
        <span style={BADGE_STYLE}>ZERO LAYOUT-SHIFT OVERLAY DRAWERS</span>
      </div>
      <div style={HERO_WIDTH_STYLE}>
        CenterStage Width: {Math.round(width)}px
      </div>
      <p style={BODY_STYLE}>
        Open either Slide-Over Drawer below or from the EdgeBar — CenterStage stays at {Math.round(width)} × {Math.round(height)}px with 0px reflow!
      </p>
    </div>
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <button type="button" style={BTN_STYLE} onClick={() => controller.toggleEdgeSlot('left-top')}>
        Toggle Left Assets Drawer
      </button>
      <button type="button" style={BTN_STYLE} onClick={() => controller.toggleEdgeSlot('right-top')}>
        Toggle Right Copilot Drawer
      </button>
    </div>
  </div>
);

export const DrawerAssetsPanel: React.FC<RedDokiaViewRenderProps> = ({ width, controller }) => (
  <div style={PANEL_STYLE}>
    <div>
      <div>
        <span style={BADGE_STYLE}>SLIDE-OVER · left-top ({Math.round(width)}px)</span>
      </div>
      <p style={BODY_STYLE}>
        Floats above CenterStage without resizing WebGPU/Canvas viewports underneath.
      </p>
    </div>
    <div>
      <button type="button" style={BTN_STYLE} onClick={() => controller.toggleEdgeSlotDrawer('left-top')}>
        Switch Dock / Drawer Mode
      </button>
    </div>
  </div>
);

export const DrawerCopilotPanel: React.FC<RedDokiaViewRenderProps> = ({ width, controller }) => (
  <div style={PANEL_STYLE}>
    <div>
      <div>
        <span style={BADGE_STYLE}>SLIDE-OVER · right-top ({Math.round(width)}px)</span>
      </div>
      <p style={BODY_STYLE}>
        Drag the inner drawer edge to resize width, or click outside to dismiss.
      </p>
    </div>
    <div>
      <button type="button" style={BTN_STYLE} onClick={() => controller.toggleEdgeSlotDrawer('right-top')}>
        Switch Dock / Drawer Mode
      </button>
    </div>
  </div>
);
