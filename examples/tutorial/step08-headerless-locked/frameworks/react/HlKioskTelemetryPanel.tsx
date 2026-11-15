import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

const KIOSK_BODY_STYLE = {
  margin: 0,
  fontSize: '14px',
  lineHeight: 1.6,
  color: 'var(--rd-text-muted)',
  fontVariantNumeric: 'tabular-nums',
  marginTop: 6,
} as const;

/**
 * [EN] Headerless kiosk telemetry widget ('hl-kiosk-telemetry') occupying 100% group height when `showHeader: false`.
 * [KO] `showHeader: false` 상태에서 탭 바 없이 그룹의 100% 전체 높이를 사용하는 키오스크 텔레메트리 패널('hl-kiosk-telemetry')입니다.
 */
export default function HlKioskTelemetryPanel({
  width,
  height,
  groupId,
  geometry,
}: RedDokiaViewRenderProps) {
  const locked = Boolean(geometry.groupRects[groupId]?.node?.locked);

  return (
    <div className="rd-panel-root rd-panel-root--between rd-panel-root--alt">
      <div className="rd-panel-row-between">
        <span className="rd-panel-badge rd-panel-badge--success">
          ● KIOSK TELEMETRY FEED
        </span>
        <span className="rd-panel-badge rd-panel-badge--warning">
          {locked ? 'LOCKED' : 'UNLOCKED'}
        </span>
      </div>
      <div>
        <div className="rd-panel-hero">
          {Math.round(width)} × {Math.round(height)}px
        </div>
        <p style={KIOSK_BODY_STYLE}>
          100% full-bleed viewport height with{' '}
          <code className="rd-panel-inline-code">showHeader: false</code>.
        </p>
      </div>
    </div>
  );
}
