import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

const MONO_BTN_STYLE =
  'min-height:34px;padding:8px 14px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;background:var(--rd-group-header-bg);color:var(--rd-text-main);border:1px solid var(--rd-border);font-family:var(--rd-font-mono);text-align:left;';

/**
 * [EN] Pure DOM panel mount handler for the Equalize & Corner Sash panel ('rsz-a11y-bottom').
 * [KO] 분할 균등화 및 코너 분할선 안내 패널('rsz-a11y-bottom')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const RszA11yBottomPanel: RedDokiaViewMountHandler = (
  container,
  { controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading">2D Corner Sash &amp; Equalize</strong>
      <button type="button" style="${MONO_BTN_STYLE}" data-eq>
        equalizeSplit('rsz-right-col')
      </button>
    </div>
  `;

  // [EN] Equalize the vertical split in 'rsz-right-col' to 50:50
  // [KO] 'rsz-right-col' 수직 분할 영역의 비율을 50:50으로 균등 배분
  container.querySelector('[data-eq]')!.addEventListener('click', () => {
    controller.equalizeSplit('rsz-right-col');
  });
};

export default RszA11yBottomPanel;
