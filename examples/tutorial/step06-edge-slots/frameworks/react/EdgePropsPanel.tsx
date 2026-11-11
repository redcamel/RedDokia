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
 * [EN] Properties panel ('edge-props') bound to `edgeSlot: 'right-top'`.
 * [KO] 우상단 외곽 슬롯(`edgeSlot: 'right-top'`)에 바인딩된 속성 패널('edge-props')입니다.
 */
export default function EdgePropsPanel({
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span className="rd-panel-badge rd-panel-badge--teal">
            edgeSlot: &apos;right-top&apos;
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
          onClick={() => controller.toggleEdgeSlot('right-top')}
        >
          Collapse right-top
        </button>
      </div>
    </div>
  );
}
