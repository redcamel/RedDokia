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
  padding: '6px 12px',
  borderRadius: 6,
  fontSize: 12,
  fontWeight: 600,
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
};

export const DrawerViewportPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, controller }) => (
  <div style={PANEL_STYLE}>
    <div>
      <div style={{ fontSize: 11, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-accent-teal)' }}>
        ZERO LAYOUT-SHIFT OVERLAY DRAWERS
      </div>
      <div style={{ marginTop: 10, fontSize: 24, fontWeight: 800, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-accent)' }}>
        CenterStage Width: {Math.round(width)}px
      </div>
      <p style={{ margin: '6px 0 0', fontSize: 12.5, color: 'var(--rd-text-muted)' }}>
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
      <div style={{ fontSize: 11, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-accent-teal)' }}>
        SLIDE-OVER · left-top ({Math.round(width)}px)
      </div>
      <p style={{ marginTop: 8, fontSize: 12.5, color: 'var(--rd-text-muted)' }}>
        Floats above CenterStage without resizing WebGPU/Canvas viewports underneath.
      </p>
    </div>
    <button type="button" style={BTN_STYLE} onClick={() => controller.toggleEdgeSlotDrawer('left-top')}>
      Switch Dock / Drawer Mode
    </button>
  </div>
);

export const DrawerCopilotPanel: React.FC<RedDokiaViewRenderProps> = ({ width, controller }) => (
  <div style={PANEL_STYLE}>
    <div>
      <div style={{ fontSize: 11, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-accent-teal)' }}>
        SLIDE-OVER · right-top ({Math.round(width)}px)
      </div>
      <p style={{ marginTop: 8, fontSize: 12.5, color: 'var(--rd-text-muted)' }}>
        Drag the inner drawer edge to resize width, or click outside to dismiss.
      </p>
    </div>
    <button type="button" style={BTN_STYLE} onClick={() => controller.toggleEdgeSlotDrawer('right-top')}>
      Switch Dock / Drawer Mode
    </button>
  </div>
);
