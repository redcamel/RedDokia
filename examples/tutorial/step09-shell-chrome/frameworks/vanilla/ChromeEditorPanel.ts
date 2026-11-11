import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the main AppShell editor ('chrome-editor').
 * [KO] 메인 에디터 패널('chrome-editor')의 순수 DOM 마운트 핸들러입니다.
 */
const ChromeEditorPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, layoutState, controller }
) => {
  let nextTheme = layoutState.themeId === 'dark' ? 'light' : 'dark';
  let nextLocale: 'ko' | 'en' = controller.getLocale() === 'ko' ? 'en' : 'ko';

  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span class="rd-panel-badge rd-panel-badge--accent">CUSTOM SHELL CHROME SLOTS</span>
        </div>
        <h4 class="rd-panel-title rd-panel-title--spaced" data-title>
          RedDokia Cloud Studio (${Math.round(width)} × ${Math.round(height)}px)
        </h4>
        <p class="rd-panel-body">
          Inspect the custom <code class="rd-panel-inline-code">logoText="CS"</code>, TopBar right actions, and StatusBar telemetry badge below.
        </p>
      </div>
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn" data-theme>
          Switch to ${nextTheme} theme
        </button>
        <button type="button" class="rd-panel-btn" data-locale>
          Locale: ${controller.getLocale().toUpperCase()} → ${nextLocale.toUpperCase()}
        </button>
      </div>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  const themeBtn = container.querySelector('[data-theme]')!;
  const localeBtn = container.querySelector('[data-locale]')!;

  themeBtn.addEventListener('click', () => {
    controller.setTheme(nextTheme);
  });
  localeBtn.addEventListener('click', () => {
    controller.setLocale(nextLocale);
  });

  return {
    update: ({ width: w, height: h, layoutState: nextState }) => {
      nextTheme = nextState.themeId === 'dark' ? 'light' : 'dark';
      nextLocale = controller.getLocale() === 'ko' ? 'en' : 'ko';
      titleEl.textContent = `RedDokia Cloud Studio (${Math.round(w)} × ${Math.round(h)}px)`;
      themeBtn.textContent = `Switch to ${nextTheme} theme`;
      localeBtn.textContent = `Locale: ${controller.getLocale().toUpperCase()} → ${nextLocale.toUpperCase()}`;
    },
  };
};

export default ChromeEditorPanel;
