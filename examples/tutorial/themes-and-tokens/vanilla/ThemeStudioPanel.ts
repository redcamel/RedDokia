/**
 * [EN] Switches `dark`/`light` via `controller.setTheme()` and overrides design tokens via `themeTokens`.
 * [KO] `controller.setTheme()`로 다크/라이트 테마를 전환하고 `themeTokens`로 브랜드 디자인 토큰을 덮어씁니다.
 */
import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const ThemeStudioPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Built-in Theme &amp; Brand Tokens</h3>
      <p style="font-size: 13px; opacity: 0.85">Active theme: <code data-theme></code></p>
      <div style="display: flex; gap: 8px; margin-bottom: 14px">
        <button type="button" data-dark>Dark Theme</button>
        <button type="button" data-light>Light Theme</button>
      </div>
      <p style="font-size: 12.5px; opacity: 0.8">
        <code>themeTokens</code> overrides individual CSS variables such as
        <code>accent: '#6366f1'</code> and <code>islandRadius: '10px'</code> on top of the active theme.
      </p>
    </div>
  `;

  const themeEl = container.querySelector<HTMLElement>('[data-theme]')!;
  container.querySelector('[data-dark]')!.addEventListener('click', () => {
    currentProps.controller.setTheme('dark');
  });
  container.querySelector('[data-light]')!.addEventListener('click', () => {
    currentProps.controller.setTheme('light');
  });

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    themeEl.textContent = props.layoutState.themeId;
  };

  syncDom(initialProps);

  return { update: syncDom };
};

export default ThemeStudioPanel;
