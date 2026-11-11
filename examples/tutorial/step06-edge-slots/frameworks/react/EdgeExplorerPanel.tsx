import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

const SLOT_BOUNDS_STYLE = {
  margin: 0,
  fontSize: '18px',
  fontWeight: 700,
  letterSpacing: '-0.015em',
  lineHeight: 1.35,
  color: 'var(--rd-text-main)',
  fontVariantNumeric: 'tabular-nums',
  marginTop: 8,
  fontFamily: 'var(--rd-font-mono)',
} as const;

/**
 * [EN] Explorer panel ('edge-explorer') bound to `edgeSlot: 'left-top'`.
 * [KO] 좌상단 외곽 슬롯(`edgeSlot: 'left-top'`)에 바인딩된 탐색기 패널('edge-explorer')입니다.
 */
export default function EdgeExplorerPanel({
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span className="rd-panel-badge rd-panel-badge--teal">
            edgeSlot: &apos;left-top&apos;
          </span>
        </div>
        <div style={SLOT_BOUNDS_STYLE}>
          {Math.round(width)} × {Math.round(height)}px
        </div>
      </div>
      <div>
        <button
          type="button"
          className="rd-panel-btn rd-panel-btn--mono"
          onClick={() => controller.toggleEdgeSlot('left-top')}
        >
          Collapse left-top
        </button>
      </div>
    </div>
  );
}
