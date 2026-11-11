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
 * [EN] Left fixed-pixel navigation sidebar ('const-fixed-nav') with `fixed: true` and `minSize: 170` / `maxSize: 320`.
 * [KO] 좌측 고정 픽셀 내비게이션 사이드바('const-fixed-nav'): `fixed: true` 및 170~320px 크기 제한 적용.
 */
export default function ConstFixedNavPanel({
  width,
  height,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <span className="rd-panel-badge rd-panel-badge--teal">
          fixed: true · 170–320px
        </span>
        <div className="rd-panel-hero rd-panel-hero--warning">
          {Math.round(width)}px
        </div>
        <p style={SPACED_BODY_STYLE}>
          Holds pixel width when outer container resizes. Height:{' '}
          {Math.round(height)}px.
        </p>
      </div>
    </div>
  );
}
