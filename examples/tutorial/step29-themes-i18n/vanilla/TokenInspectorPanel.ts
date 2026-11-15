import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the Live Token Inspector ('token-inspector').
 * [KO] 실시간 테마·다국어 토큰 인스펙터('token-inspector')를 위한 순수 DOM 마운트 핸들러입니다.
 */
const TokenInspectorPanel: RedDokiaViewMountHandler = (
  container,
  { controller, layoutState }
) => {
  container.innerHTML = `
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading">Active Runtime State</strong>
      <div class="rd-panel-mono-card">
        themeId: <strong data-theme>${layoutState.themeId}</strong><br />
        locale: <strong data-locale>${controller.getLocale()}</strong>
      </div>
      <div class="rd-panel-body">
        Right-click any tab header, inspect the TopBar / StatusBar, or press <code class="rd-panel-inline-code">Ctrl+K</code> to verify instant localized UI strings and zero-JS-reflow CSS variable theming.
      </div>
    </div>
  `;

  const themeEl = container.querySelector('[data-theme]')!;
  const localeEl = container.querySelector('[data-locale]')!;

  return {
    update: ({ layoutState: nextState }) => {
      themeEl.textContent = nextState.themeId;
      localeEl.textContent = controller.getLocale();
    },
  };
};

export default TokenInspectorPanel;
