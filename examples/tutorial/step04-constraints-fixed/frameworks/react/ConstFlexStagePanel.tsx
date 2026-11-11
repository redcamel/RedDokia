import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

const SPACED_BODY_STYLE = {
  margin: 0,
  fontSize: '14px',
  lineHeight: 1.6,
  color: 'var(--rd-text-muted)',
  fontVariantNumeric: 'tabular-nums',
  marginTop: 8,
} as const;

/**
 * [EN] Elastic center stage panel ('const-flex-stage') that absorbs outer container width changes.
 * [KO] 외부 컨테이너 폭 변화를 탄력적으로 흡수하는 중앙 스테이지 패널('const-flex-stage')입니다.
 */
export default function ConstFlexStagePanel({
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <span className="rd-panel-badge rd-panel-badge--teal">
          centerStage · minSize: 260px
        </span>
        <div className="rd-panel-hero">
          {Math.round(width)} × {Math.round(height)}px
        </div>
        <p style={SPACED_BODY_STYLE}>
          Switch container width presets above to watch Fixed Nav lock at 220px
          while this stage absorbs the delta.
        </p>
      </div>
      <div>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.resetLayout()}
        >
          Reset Constraints
        </button>
      </div>
    </div>
  );
}
