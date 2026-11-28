/**
 * [EN] Switches between built-in (`dark`, `light`) and custom (`ocean`, `warmPaper`) themes via `controller.setTheme()`.
 * [KO] `controller.setTheme()`로 내장(`dark`, `light`) 및 커스텀(`ocean`, `warmPaper`) 테마를 실시간 전환합니다.
 */
import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const THEME_PRESETS = [
  { id: 'dark', label: 'Dark', meta: 'built-in · accent #818cf8 · radius 10px' },
  { id: 'light', label: 'Light', meta: 'built-in · accent #4f46e5 · radius 10px' },
  { id: 'ocean', label: 'Ocean', meta: 'base: dark · accent #38bdf8 · radius 16px' },
  { id: 'warmPaper', label: 'Warm Paper', meta: 'base: light · accent #b45309 · radius 6px' },
] as const;

const ThemeStudioPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div style="padding: 20px">
      <h3 style="margin-top: 0; margin-bottom: 8px">Themes &amp; Token Cascade</h3>
      <p style="margin-top: 0; margin-bottom: 14px; font-size: 13px; opacity: 0.85">
        Active theme: <code data-theme></code>
      </p>
      <div data-buttons style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px"></div>
      <div style="padding: 10px 12px; border-radius: var(--rd-island-radius); border: 1px solid var(--rd-border); background: var(--rd-group-header-bg); font-size: 14px; line-height: 1.6">
        <div style="font-weight: 600; margin-bottom: 4px">
          Cascade: <code>base</code> → <code>themeTokens</code> → <code>themes[id]</code>
        </div>
        <div data-meta style="opacity: 0.85"></div>
      </div>
    </div>
  `;

  const themeEl = container.querySelector<HTMLElement>('[data-theme]')!;
  const buttonsEl = container.querySelector<HTMLElement>('[data-buttons]')!;
  const metaEl = container.querySelector<HTMLElement>('[data-meta]')!;

  const buttons = THEME_PRESETS.map((preset) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = preset.label;
    btn.addEventListener('click', () => {
      // [EN] Switch to any built-in or custom theme registered in `themes` at runtime
      // [KO] 내장 테마 또는 `themes`에 등록된 커스텀 테마로 런타임 즉시 전환
      currentProps.controller.setTheme(preset.id);
    });
    buttonsEl.appendChild(btn);
    return { preset, btn };
  });

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    const activeTheme = props.layoutState.themeId;
    themeEl.textContent = activeTheme;

    const activePreset =
      THEME_PRESETS.find((preset) => preset.id === activeTheme) ??
      THEME_PRESETS[0];
    metaEl.textContent = activePreset.meta;

    for (const { preset, btn } of buttons) {
      const isActive = preset.id === activeTheme;
      btn.style.fontWeight = isActive ? '700' : '400';
      btn.style.borderColor = isActive ? 'var(--rd-accent)' : '';
    }
  };

  syncDom(initialProps);

  return { update: syncDom };
};

export default ThemeStudioPanel;
