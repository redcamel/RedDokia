import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { panelStyles } from '../../components/panelStyles';

const SPACED_BODY_STYLE: React.CSSProperties = {
  ...panelStyles.body,
  marginTop: 10,
};

export const DrawerViewportPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, controller }) => (
  <div style={panelStyles.rootBetween}>
    <div>
      <div>
        <span style={panelStyles.badgeTeal}>ZERO LAYOUT-SHIFT OVERLAY DRAWERS</span>
      </div>
      <div style={panelStyles.heroBounds}>
        CenterStage Width: {Math.round(width)}px
      </div>
      <p style={SPACED_BODY_STYLE}>
        Open either Slide-Over Drawer below or from the EdgeBar — CenterStage stays at {Math.round(width)} × {Math.round(height)}px with 0px reflow!
      </p>
    </div>
    <div style={panelStyles.row}>
      <button type="button" style={panelStyles.btn} onClick={() => controller.toggleEdgeSlot('left-top')}>
        Toggle Left Assets Drawer
      </button>
      <button type="button" style={panelStyles.btn} onClick={() => controller.toggleEdgeSlot('right-top')}>
        Toggle Right Copilot Drawer
      </button>
    </div>
  </div>
);

export const DrawerAssetsPanel: React.FC<RedDokiaViewRenderProps> = ({ width, controller }) => (
  <div style={panelStyles.rootBetween}>
    <div>
      <div>
        <span style={panelStyles.badgeTeal}>SLIDE-OVER · left-top ({Math.round(width)}px)</span>
      </div>
      <p style={SPACED_BODY_STYLE}>
        Floats above CenterStage without resizing WebGPU/Canvas viewports underneath.
      </p>
    </div>
    <div>
      <button type="button" style={panelStyles.btn} onClick={() => controller.toggleEdgeSlotDrawer('left-top')}>
        Switch Dock / Drawer Mode
      </button>
    </div>
  </div>
);

export const DrawerCopilotPanel: React.FC<RedDokiaViewRenderProps> = ({ width, controller }) => (
  <div style={panelStyles.rootBetween}>
    <div>
      <div>
        <span style={panelStyles.badgeTeal}>SLIDE-OVER · right-top ({Math.round(width)}px)</span>
      </div>
      <p style={SPACED_BODY_STYLE}>
        Drag the inner drawer edge to resize width, or click outside to dismiss.
      </p>
    </div>
    <div>
      <button type="button" style={panelStyles.btn} onClick={() => controller.toggleEdgeSlotDrawer('right-top')}>
        Switch Dock / Drawer Mode
      </button>
    </div>
  </div>
);
