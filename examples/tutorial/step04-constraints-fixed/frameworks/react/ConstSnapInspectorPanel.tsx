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
 * [EN] Right snap-collapsible inspector panel ('const-snap-inspector') with `snap: true` and `minSize: 180`.
 * [KO] 우측 스냅 폴딩 인스펙터 패널('const-snap-inspector'): 최소 크기(180px) 이하로 드래그 시 자동 접힘(`snap: true`).
 */
export default function ConstSnapInspectorPanel({
  width,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <span className="rd-panel-badge rd-panel-badge--teal">
          snap: true · min: 180px
        </span>
        <div className="rd-panel-hero rd-panel-hero--teal">
          {Math.round(width)}px
        </div>
        <p style={SPACED_BODY_STYLE}>
          Drag sash right past 180px threshold to auto-snap collapse into the
          right EdgeBar.
        </p>
      </div>
    </div>
  );
}
