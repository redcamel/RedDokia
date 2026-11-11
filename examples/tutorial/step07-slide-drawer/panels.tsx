import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

const SPACED_BODY_STYLE: React.CSSProperties = {
  margin: 0,
  fontSize: '14px',
  lineHeight: 1.6,
  color: 'var(--rd-text-muted)',
  fontVariantNumeric: 'tabular-nums',
  marginTop: 10,
};

export const DrawerViewportPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, controller }) => (
  <div className="rd-panel-root rd-panel-root--between">
    <div>
      <div>
        <span className="rd-panel-badge rd-panel-badge--teal">ZERO LAYOUT-SHIFT OVERLAY DRAWERS</span>
      </div>
      <div className="rd-panel-hero">
        CenterStage Width: {Math.round(width)}px
      </div>
      <p style={SPACED_BODY_STYLE}>
        Open either Slide-Over Drawer below or from the EdgeBar — CenterStage stays at {Math.round(width)} × {Math.round(height)}px with 0px reflow!
      </p>
    </div>
    <div className="rd-panel-row">
      <button type="button" className="rd-panel-btn" onClick={() => controller.toggleEdgeSlot('left-top')}>
        Toggle Left Assets Drawer
      </button>
      <button type="button" className="rd-panel-btn" onClick={() => controller.toggleEdgeSlot('right-top')}>
        Toggle Right Copilot Drawer
      </button>
    </div>
  </div>
);

export const DrawerAssetsPanel: React.FC<RedDokiaViewRenderProps> = ({ width, controller }) => (
  <div className="rd-panel-root rd-panel-root--between">
    <div>
      <div>
        <span className="rd-panel-badge rd-panel-badge--teal">SLIDE-OVER · left-top ({Math.round(width)}px)</span>
      </div>
      <p style={SPACED_BODY_STYLE}>
        Floats above CenterStage without resizing WebGPU/Canvas viewports underneath.
      </p>
    </div>
    <div>
      <button type="button" className="rd-panel-btn" onClick={() => controller.toggleEdgeSlotDrawer('left-top')}>
        Switch Dock / Drawer Mode
      </button>
    </div>
  </div>
);

export const DrawerCopilotPanel: React.FC<RedDokiaViewRenderProps> = ({ width, controller }) => (
  <div className="rd-panel-root rd-panel-root--between">
    <div>
      <div>
        <span className="rd-panel-badge rd-panel-badge--teal">SLIDE-OVER · right-top ({Math.round(width)}px)</span>
      </div>
      <p style={SPACED_BODY_STYLE}>
        Drag the inner drawer edge to resize width, or click outside to dismiss.
      </p>
    </div>
    <div>
      <button type="button" className="rd-panel-btn" onClick={() => controller.toggleEdgeSlotDrawer('right-top')}>
        Switch Dock / Drawer Mode
      </button>
    </div>
  </div>
);
