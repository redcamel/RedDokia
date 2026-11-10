import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { panelStyles } from '../../components/panelStyles';

const VIEWPORT_LABEL_STYLE: React.CSSProperties = {
  fontSize: 12.5,
  fontWeight: 600,
  color: 'var(--rd-text-muted)',
};

const META_OFFSET_STYLE: React.CSSProperties = {
  ...panelStyles.monoMeta,
  marginTop: 8,
};

export const WelcomePanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, controller }) => (
  <div style={panelStyles.rootBetween}>
    <div style={panelStyles.col}>
      <div><span style={panelStyles.badgeAccent}>STEP 01 · QUICKSTART</span></div>
      <h3 style={panelStyles.title}>Declarative 2-Pane Workbench</h3>
      <p style={panelStyles.body}>
        Drag the center sash to resize at 120fps, or drag tabs between groups to re-dock.
      </p>
    </div>
    <div style={panelStyles.rowBetween}>
      <code style={panelStyles.codeReadout}>
        {Math.round(width)} × {Math.round(height)}px
      </code>
      <button type="button" style={panelStyles.btn} onClick={() => controller.equalizeSplit('qs-root')}>
        Equalize 50:50
      </button>
    </div>
  </div>
);

export const LiveBoundsPanel: React.FC<RedDokiaViewRenderProps> = ({ viewId, groupId, width, height, controller }) => (
  <div style={panelStyles.rootBetween}>
    <div style={panelStyles.col}>
      <div><span style={panelStyles.badgeAccent}>LIVE GEOMETRY</span></div>
      <div style={panelStyles.card}>
        <div style={VIEWPORT_LABEL_STYLE}>Viewport Bounds</div>
        <div style={panelStyles.heroBounds}>
          {Math.round(width)} × {Math.round(height)}px
        </div>
        <div style={META_OFFSET_STYLE}>
          view: {viewId} · group: {groupId ?? 'floating'}
        </div>
      </div>
    </div>
    <div>
      <button type="button" style={panelStyles.btn} onClick={() => controller.resetLayout()}>
        Reset Layout
      </button>
    </div>
  </div>
);
