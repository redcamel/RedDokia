import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

export default function LiveBoundsPanel({
  viewId,
  groupId,
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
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
}
