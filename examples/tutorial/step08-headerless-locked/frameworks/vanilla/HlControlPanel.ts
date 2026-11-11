import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the Runtime Group Guard Controls panel ('hl-control-view').
 * [KO] 키오스크 그룹의 `showHeader` 및 `locked` 옵션을 런타임 제어하는 패널('hl-control-view')의 순수 DOM 마운트 핸들러입니다.
 */
const HlControlPanel: RedDokiaViewMountHandler = (
  container,
  { geometry, controller }
) => {
  let showHeader =
    geometry.groupRects['hl-kiosk-group']?.node?.showHeader !== false;
  let locked = Boolean(geometry.groupRects['hl-kiosk-group']?.node?.locked);

  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span class="rd-panel-badge rd-panel-badge--teal">HEADERLESS &amp; LOCKED CHROME</span>
        </div>
        <h4 class="rd-panel-title rd-panel-title--spaced">Runtime Group Guard Controls</h4>
        <p class="rd-panel-body">
          Try dragging <code class="rd-panel-inline-code">DraggableTab.tsx</code> onto the right pane — while <code class="rd-panel-inline-code">locked: true</code>, drop zones are rejected.
        </p>
      </div>
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn rd-panel-btn--mono" data-header>
          showHeader: ${String(showHeader)}
        </button>
        <button type="button" class="rd-panel-btn rd-panel-btn--mono" data-lock>
          locked: ${String(locked)}
        </button>
      </div>
    </div>
  `;

  const headerBtn = container.querySelector('[data-header]')!;
  const lockBtn = container.querySelector('[data-lock]')!;

  headerBtn.addEventListener('click', () => {
    controller.setGroupOptions('hl-kiosk-group', { showHeader: !showHeader });
  });
  lockBtn.addEventListener('click', () => {
    controller.setGroupOptions('hl-kiosk-group', { locked: !locked });
  });

  return {
    update: ({ geometry: nextGeo }) => {
      const node = nextGeo.groupRects['hl-kiosk-group']?.node;
      showHeader = node?.showHeader !== false;
      locked = Boolean(node?.locked);
      headerBtn.textContent = `showHeader: ${String(showHeader)}`;
      lockBtn.textContent = `locked: ${String(locked)}`;
    },
  };
};

export default HlControlPanel;
