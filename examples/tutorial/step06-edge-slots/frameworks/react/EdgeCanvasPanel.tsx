import type { EdgeSlot, RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

const SLOTS: EdgeSlot[] = [
  'left-top',
  'left-bottom',
  'bottom',
  'right-top',
  'right-bottom',
];

/**
 * [EN] Primary center canvas panel ('edge-canvas') providing toggle buttons for all 5 peripheral `EdgeSlot` positions.
 * [KO] 5개 외곽 슬롯(`EdgeSlot`)을 개별 토글할 수 있는 중앙 캔버스 패널('edge-canvas')입니다.
 */
export default function EdgeCanvasPanel({
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span className="rd-panel-badge rd-panel-badge--accent">
            5-SLOT PERIPHERAL IDE SHELL
          </span>
        </div>
        <h4 className="rd-panel-title rd-panel-title--spaced">
          Center Canvas ({Math.round(width)} × {Math.round(height)}px)
        </h4>
        <p className="rd-panel-body">
          Click EdgeBar rail icons on the left/right stripes or toggle any slot
          below:
        </p>
      </div>
      <div className="rd-panel-row">
        {SLOTS.map((slot) => (
          <button
            key={slot}
            type="button"
            className="rd-panel-btn rd-panel-btn--mono"
            onClick={() => controller.toggleEdgeSlot(slot)}
          >
            {slot}
          </button>
        ))}
      </div>
    </div>
  );
}
