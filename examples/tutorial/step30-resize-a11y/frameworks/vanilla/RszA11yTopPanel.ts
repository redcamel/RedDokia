import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the WAI-ARIA Sash Guide ('rsz-a11y-top').
 * [KO] WAI-ARIA 분할선 키보드 조작 가이드('rsz-a11y-top')를 위한 순수 DOM 마운트 핸들러입니다.
 */
const RszA11yTopPanel: RedDokiaViewMountHandler = container => {
  container.innerHTML = `
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading">WAI-ARIA Keyboard Sash Navigation</strong>
      <div class="rd-panel-body">
        • Press <code class="rd-panel-inline-code">Tab</code> to focus a <code class="rd-panel-inline-code">role="separator"</code> Sash.<br />
        • Press <code class="rd-panel-inline-code">ArrowLeft</code> / <code class="rd-panel-inline-code">ArrowRight</code> or <code class="rd-panel-inline-code">ArrowUp</code> / <code class="rd-panel-inline-code">ArrowDown</code> to resize.<br />
        • Press <code class="rd-panel-inline-code">Enter</code> (or double-click Sash) to equalize split siblings!
      </div>
    </div>
  `;
};

export default RszA11yTopPanel;
