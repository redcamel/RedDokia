import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

const START_BTN_STYLE =
  'min-height:34px;padding:8px 14px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;background:var(--rd-group-header-bg);color:var(--rd-text-main);border:1px solid var(--rd-border);align-self:flex-start;';

/**
 * [EN] Pure DOM panel mount handler for Sandbox A ('snap-sandbox-a').
 * [KO] Sandbox A 패널('snap-sandbox-a')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const SnapSandboxAPanel: RedDokiaViewMountHandler = (
  container,
  { controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading">Sandbox A</strong>
      <button type="button" style="${START_BTN_STYLE}" data-split>Split Vertical</button>
    </div>
  `;

  // [EN] Split 'snap-right' vertically
  // [KO] 'snap-right' 그룹을 수직 분할
  container.querySelector('[data-split]')!.addEventListener('click', () => {
    controller.splitGroup('snap-right', 'vertical');
  });
};

export default SnapSandboxAPanel;
