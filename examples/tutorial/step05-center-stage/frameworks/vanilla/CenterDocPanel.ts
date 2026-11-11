import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the protected CenterStage document panel ('cs-doc-1', 'cs-doc-2').
 * [KO] 보호된 CenterStage 문서 패널('cs-doc-1', 'cs-doc-2')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const CenterDocPanel: RedDokiaViewMountHandler = (
  container,
  { viewId, groupId, width, height, controller }
) => {
  let currentGroupId = groupId;

  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span class="rd-panel-badge rd-panel-badge--teal">PROTECTED · centerStage: true</span>
        </div>
        <h4 class="rd-panel-title rd-panel-title--spaced">CenterStage Document (${viewId})</h4>
        <p class="rd-panel-body">
          Closing every document tab keeps this stage alive and renders custom <code class="rd-panel-inline-code">renderEmptyCenter</code> (<span data-size>${Math.round(width)} × ${Math.round(height)}px</span>).
        </p>
      </div>
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn" data-close-center>Close All Center Tabs</button>
        <button type="button" class="rd-panel-btn" data-reset>Reset Layout</button>
      </div>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;
  container
    .querySelector('[data-close-center]')!
    .addEventListener('click', () => {
      if (currentGroupId) {
        controller.closeAllViews(currentGroupId);
      }
    });
  container.querySelector('[data-reset]')!.addEventListener('click', () => {
    controller.resetLayout();
  });

  return {
    update: ({ groupId: nextGroupId, width: w, height: h }) => {
      currentGroupId = nextGroupId;
      sizeEl.textContent = `${Math.round(w)} × ${Math.round(h)}px`;
    },
  };
};

export default CenterDocPanel;
