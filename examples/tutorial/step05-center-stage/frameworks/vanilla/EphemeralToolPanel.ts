import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the ephemeral tool panel ('cs-tool-a', 'cs-tool-b').
 * [KO] 자동 정리(Auto-Prune) 일반 도구 패널('cs-tool-a', 'cs-tool-b')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const EphemeralToolPanel: RedDokiaViewMountHandler = (
  container,
  { viewId, groupId, width, height, controller }
) => {
  let currentGroupId = groupId;

  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span class="rd-panel-badge rd-panel-badge--warning">NORMAL GROUP · emptyBehavior: 'prune'</span>
        </div>
        <h4 class="rd-panel-title rd-panel-title--spaced" data-title>Auto-Pruning Group (${viewId})</h4>
        <p class="rd-panel-body" data-body>
          Close all tabs in this group and it vanishes automatically (${Math.round(width)} × ${Math.round(height)}px).
        </p>
      </div>
      <div>
        <button type="button" class="rd-panel-btn" data-close-all>Close All Tool Tabs (Prune)</button>
      </div>
    </div>
  `;

  const bodyEl = container.querySelector('[data-body]')!;
  container.querySelector('[data-close-all]')!.addEventListener('click', () => {
    if (currentGroupId) {
      controller.closeAllViews(currentGroupId);
    }
  });

  return {
    update: ({ groupId: nextGroupId, width: w, height: h }) => {
      currentGroupId = nextGroupId;
      bodyEl.textContent = `Close all tabs in this group and it vanishes automatically (${Math.round(w)} × ${Math.round(h)}px).`;
    },
  };
};

export default EphemeralToolPanel;
