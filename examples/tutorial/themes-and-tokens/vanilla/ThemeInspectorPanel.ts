/**
 * [EN] Inspects shared `themeTokens`, the active `themes[id]` definition, and the final resolved `--rd-*` CSS variables live.
 * [KO] 공통 `themeTokens`, 현재 활성 테마 `themes[id]` 정의, 최종 적용된 `--rd-*` CSS 스와치를 구분해 실시간으로 보여줍니다.
 */
import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const SHARED_THEME_TOKENS = [{ key: 'islandRadius', value: '10px' }] as const;

const THEME_DEFINITIONS: Record<
  string,
  ReadonlyArray<{ key: string; value: string }>
> = {
  dark: [{ key: 'accent', value: '#818cf8' }],
  light: [{ key: 'accent', value: '#4f46e5' }],
  ocean: [
    { key: 'base', value: 'dark' },
    { key: 'islandRadius', value: '16px' },
    { key: 'shellBg', value: '#07131f' },
    { key: 'panelBg', value: '#0c1f33' },
    { key: 'contentsBg', value: '#0a1929' },
    { key: 'groupHeaderBg', value: '#102840' },
    { key: 'accent', value: '#38bdf8' },
    { key: 'border', value: '#1e3a5f' },
  ],
  warmPaper: [
    { key: 'base', value: 'light' },
    { key: 'islandRadius', value: '6px' },
    { key: 'shellBg', value: '#f5efe6' },
    { key: 'panelBg', value: '#fbf8f3' },
    { key: 'contentsBg', value: '#fffdf9' },
    { key: 'groupHeaderBg', value: '#efe7da' },
    { key: 'accent', value: '#b45309' },
    { key: 'border', value: '#dfd3c3' },
  ],
};

const CSS_SWATCHES = [
  { name: '--rd-shell-bg', label: 'Shell Backdrop' },
  { name: '--rd-panel-bg', label: 'Side Panel Surface' },
  { name: '--rd-contents-bg', label: 'Contents Surface' },
  { name: '--rd-group-header-bg', label: 'Tab Header Bar' },
  { name: '--rd-accent', label: 'Brand Accent' },
  { name: '--rd-border', label: 'Border Divider' },
] as const;

const ThemeInspectorPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  container.innerHTML = `
    <div style="padding: 18px; line-height: 1.65; display: grid; gap: 16px">
      <div data-shape-banner style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; padding: 8px 12px; border-radius: var(--rd-island-radius); border: 1px solid var(--rd-border); background: var(--rd-panel-bg); font-size: 13.5px">
        <span>Active <code>panelShape</code>: <strong data-shape-name></strong></span>
        <code data-shape-css style="opacity: 0.8"></code>
      </div>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px">
        <section style="padding: 12px 14px; border-radius: var(--rd-island-radius); border: 1px solid var(--rd-border); background: var(--rd-panel-bg)">
          <div style="font-size: 14px; font-weight: 700; margin-bottom: 4px">1. Shared <code>themeTokens</code></div>
          <div style="font-size: 13px; opacity: 0.75; margin-bottom: 10px">Common defaults applied across every theme</div>
          <div data-shared style="display: grid; gap: 6px; font-size: 14px"></div>
        </section>
        <section style="padding: 12px 14px; border-radius: var(--rd-island-radius); border: 1px solid var(--rd-border); background: var(--rd-panel-bg)">
          <div style="font-size: 14px; font-weight: 700; margin-bottom: 4px">2. Active <code data-theme-key></code></div>
          <div style="font-size: 13px; opacity: 0.75; margin-bottom: 10px">Theme-specific tokens (overrides <code>themeTokens</code>)</div>
          <div data-active style="display: grid; gap: 5px; font-size: 14px"></div>
        </section>
      </div>
      <section>
        <div style="font-size: 14px; font-weight: 700; margin-bottom: 8px">3. Resolved CSS Swatches</div>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(155px, 1fr)); gap: 10px">
          ${CSS_SWATCHES.map(
            (token) => `
              <div style="padding: 10px; border-radius: var(--rd-island-radius); border: 1px solid var(--rd-border); background: var(--rd-panel-bg)">
                <div style="height: 24px; border-radius: 5px; margin-bottom: 8px; background: var(${token.name}); border: 1px solid var(--rd-border)"></div>
                <div style="font-size: 14px; font-weight: 600">${token.label}</div>
                <code style="font-size: 13px; opacity: 0.8">${token.name}</code>
              </div>
            `
          ).join('')}
        </div>
      </section>
    </div>
  `;

  const shapeBannerEl = container.querySelector<HTMLElement>('[data-shape-banner]')!;
  const shapeNameEl = container.querySelector<HTMLElement>('[data-shape-name]')!;
  const shapeCssEl = container.querySelector<HTMLElement>('[data-shape-css]')!;
  const sharedEl = container.querySelector<HTMLElement>('[data-shared]')!;
  const themeKeyEl = container.querySelector<HTMLElement>('[data-theme-key]')!;
  const activeEl = container.querySelector<HTMLElement>('[data-active]')!;

  let lastThemeId: string | null = null;
  let lastPanelShape: string | null = null;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    const activeShape = props.controller.getPanelShape();
    if (activeShape !== lastPanelShape) {
      lastPanelShape = activeShape;
      shapeNameEl.textContent = activeShape;
      shapeCssEl.textContent =
        activeShape === 'sharp'
          ? 'border-radius: 0px · shadow: none'
          : 'border-radius: var(--rd-island-radius)';
      shapeBannerEl.style.borderRadius =
        activeShape === 'sharp' ? '0px' : 'var(--rd-island-radius)';
    }

    const activeTheme = props.layoutState.themeId;
    if (activeTheme === lastThemeId) return;
    lastThemeId = activeTheme;

    const activeEntries = THEME_DEFINITIONS[activeTheme] ?? [];
    const overriddenKeys = new Set(activeEntries.map((entry) => entry.key));

    themeKeyEl.textContent = `themes.${activeTheme}`;

    sharedEl.replaceChildren(
      ...SHARED_THEME_TOKENS.map((item) => {
        const isOverridden = overriddenKeys.has(item.key);
        const row = document.createElement('div');
        row.style.display = 'flex';
        row.style.justifyContent = 'space-between';
        row.style.alignItems = 'center';
        row.style.gap = '8px';
        row.style.opacity = isOverridden ? '0.55' : '1';

        const keyCode = document.createElement('code');
        keyCode.textContent = item.key;

        const right = document.createElement('span');
        right.style.display = 'flex';
        right.style.alignItems = 'center';
        right.style.gap = '6px';

        const valCode = document.createElement('code');
        valCode.textContent = item.value;
        if (isOverridden) valCode.style.textDecoration = 'line-through';
        right.appendChild(valCode);

        if (isOverridden) {
          const badge = document.createElement('span');
          badge.style.fontSize = '12px';
          badge.style.color = 'var(--rd-accent)';
          badge.textContent = 'overridden';
          right.appendChild(badge);
        }

        row.append(keyCode, right);
        return row;
      })
    );

    activeEl.replaceChildren(
      ...activeEntries.map((item) => {
        const row = document.createElement('div');
        row.style.display = 'flex';
        row.style.justifyContent = 'space-between';
        row.style.alignItems = 'center';
        row.style.gap = '8px';

        const keyCode = document.createElement('code');
        keyCode.textContent = item.key;

        const right = document.createElement('span');
        right.style.display = 'inline-flex';
        right.style.alignItems = 'center';
        right.style.gap = '6px';

        if (item.value.startsWith('#')) {
          const chip = document.createElement('span');
          chip.style.width = '11px';
          chip.style.height = '11px';
          chip.style.borderRadius = '3px';
          chip.style.background = item.value;
          chip.style.border = '1px solid var(--rd-border)';
          chip.style.display = 'inline-block';
          right.appendChild(chip);
        }

        const valCode = document.createElement('code');
        valCode.textContent = item.value;
        right.appendChild(valCode);

        row.append(keyCode, right);
        return row;
      })
    );
  };

  syncDom(initialProps);

  return { update: syncDom };
};

export default ThemeInspectorPanel;
