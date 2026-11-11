import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the Explorer sidebar ('pers-sidebar').
 * [KO] 탐색기 사이드바('pers-sidebar')를 위한 순수 DOM 마운트 핸들러입니다.
 */
const PersSidebarPanel: RedDokiaViewMountHandler = (
  container,
  { width, controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading" data-heading>Sidebar (${Math.round(width)}px)</strong>
      <div class="rd-panel-body">
        Drag the sash or split panels, then click <strong>Remount</strong> above.
      </div>
      <button type="button" class="rd-panel-btn" data-reset>resetLayout()</button>
    </div>
  `;

  const headingEl = container.querySelector('[data-heading]')!;
  // [EN] Reset layout back to `defaultLayout`
  // [KO] 기본 레이아웃(`defaultLayout`)으로 초기화
  container.querySelector('[data-reset]')!.addEventListener('click', () => {
    controller.resetLayout();
  });

  return {
    update: ({ width: w }) => {
      headingEl.textContent = `Sidebar (${Math.round(w)}px)`;
    },
  };
};

export default PersSidebarPanel;
