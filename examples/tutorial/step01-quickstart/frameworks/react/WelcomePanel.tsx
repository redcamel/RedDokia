import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

export default function WelcomePanel({
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div className="rd-panel-col">
        <div>
          <span className="rd-panel-badge rd-panel-badge--accent">
            STEP 01 · QUICKSTART
          </span>
        </div>
        <h3 className="rd-panel-title">Declarative 2-Pane Workbench</h3>
        <p className="rd-panel-body">
          Drag the center sash to resize at 120fps, or drag tabs between groups
          to re-dock.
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
}
