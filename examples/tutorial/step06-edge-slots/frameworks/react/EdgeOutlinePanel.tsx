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
 * [EN] Outline panel ('edge-outline') bound to `edgeSlot: 'left-bottom'`.
 * [KO] 좌하단 외곽 슬롯(`edgeSlot: 'left-bottom'`)에 바인딩된 아웃라인 패널('edge-outline')입니다.
 */
export default function EdgeOutlinePanel({
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span className="rd-panel-badge rd-panel-badge--teal">
            edgeSlot: &apos;left-bottom&apos;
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
          onClick={() => controller.toggleEdgeSlot('left-bottom')}
        >
          Collapse left-bottom
        </button>
      </div>
    </div>
  );
}
