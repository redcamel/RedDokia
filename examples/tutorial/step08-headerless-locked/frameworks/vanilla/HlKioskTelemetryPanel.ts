import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the Headerless Kiosk Telemetry widget ('hl-kiosk-telemetry').
 * [KO] 헤더리스 키오스크 텔레메트리 패널('hl-kiosk-telemetry')의 순수 DOM 마운트 핸들러입니다.
 */
const HlKioskTelemetryPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, geometry }
) => {
  const locked = Boolean(geometry.groupRects['hl-kiosk-group']?.node?.locked);

  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between rd-panel-root--alt">
      <div class="rd-panel-row-between">
        <span class="rd-panel-badge rd-panel-badge--success">● KIOSK TELEMETRY FEED</span>
        <span class="rd-panel-badge rd-panel-badge--warning" data-lock-badge>${locked ? 'LOCKED' : 'UNLOCKED'}</span>
      </div>
      <div>
        <div class="rd-panel-hero" data-size>${Math.round(width)} × ${Math.round(height)}px</div>
        <p class="rd-panel-body" style="margin-top: 6px">
          100% full-bleed viewport height with <code class="rd-panel-inline-code">showHeader: false</code>.
        </p>
      </div>
    </div>
  `;

  const lockBadgeEl = container.querySelector('[data-lock-badge]')!;
  const sizeEl = container.querySelector('[data-size]')!;

  return {
    update: ({ width: w, height: h, geometry: nextGeo }) => {
      const isLocked = Boolean(
        nextGeo.groupRects['hl-kiosk-group']?.node?.locked
      );
      lockBadgeEl.textContent = isLocked ? 'LOCKED' : 'UNLOCKED';
      sizeEl.textContent = `${Math.round(w)} × ${Math.round(h)}px`;
    },
  };
};

export default HlKioskTelemetryPanel;
