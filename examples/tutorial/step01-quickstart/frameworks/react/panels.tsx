/** Step 01 — React Panel Components (`reddokia/react`) */
import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../../../panelStyles.css';

export const WelcomePanel: React.FC<RedDokiaViewRenderProps> = ({
  width,
  height,
  controller
}) => (
  <div className="rd-panel-root rd-panel-root--between">
    <div className="rd-panel-col">
      <div>
        <span className="rd-panel-badge rd-panel-badge--accent">
          STEP 01 · QUICKSTART
        </span>
      </div>
      <h3 className="rd-panel-title">Declarative 2-Pane Workbench</h3>
      <p className="rd-panel-body">
        Drag the center sash to resize at 120fps, or drag tabs between groups to
        re-dock.
      </p>
    </div>
    <div className="rd-panel-row-between">
      <code className="rd-panel-code-readout">
        {Math.round(width)} × {Math.round(height)}px
      </code>
      <button
        type="button"
        className="rd-panel-btn"
        onClick={() => controller.equalizeSplit('qs-root')}
      >
        Equalize 50:50
      </button>
    </div>
  </div>
);

export const LiveBoundsPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  groupId,
  width,
  height,
  controller
}) => (
  <div className="rd-panel-root rd-panel-root--between">
    <div className="rd-panel-col">
      <div>
        <span className="rd-panel-badge rd-panel-badge--accent">
          LIVE GEOMETRY
        </span>
      </div>
      <div className="rd-panel-card">
        <div className="rd-panel-viewport-label">Viewport Bounds</div>
        <div className="rd-panel-hero">
          {Math.round(width)} × {Math.round(height)}px
        </div>
        <div className="rd-panel-mono-meta rd-panel-mono-meta--offset">
          view: {viewId} · group: {groupId ?? 'floating'}
        </div>
      </div>
    </div>
    <div>
      <button
        type="button"
        className="rd-panel-btn"
        onClick={() => controller.resetLayout()}
      >
        Reset Layout
      </button>
    </div>
  </div>
);
