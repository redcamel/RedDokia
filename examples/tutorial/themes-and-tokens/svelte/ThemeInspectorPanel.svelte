<!--
  [EN] Inspects shared `themeTokens`, the active `themes[id]` definition, and the final resolved `--rd-*` CSS variables live.
  [KO] 공통 `themeTokens`, 현재 활성 테마 `themes[id]` 정의, 최종 적용된 `--rd-*` CSS 스와치를 구분해 실시간으로 보여줍니다.
-->
<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { layoutState, controller }: RedDokiaViewRenderProps = $props();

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

  const activeTheme = $derived(layoutState.themeId);
  const activeShape = $derived.by(() => {
    void layoutState;
    return controller.getPanelShape();
  });
  const activeEntries = $derived(THEME_DEFINITIONS[activeTheme] ?? []);
  const overriddenKeys = $derived(
    new Set(activeEntries.map((entry) => entry.key))
  );
</script>

<div style="padding: 18px; line-height: 1.65; display: grid; gap: 16px">
  <div
    style="
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
      padding: 8px 12px;
      border: 1px solid var(--rd-border);
      background: var(--rd-panel-bg);
      font-size: 13.5px;
    "
    style:border-radius={activeShape === 'sharp' ? '0px' : 'var(--rd-island-radius)'}
  >
    <span>
      Active <code>panelShape</code>: <strong>{activeShape}</strong>
    </span>
    <code style="opacity: 0.8">
      {activeShape === 'sharp'
        ? 'border-radius: 0px · shadow: none'
        : 'border-radius: var(--rd-island-radius)'}
    </code>
  </div>

  <div
    style="
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 12px;
    "
  >
    <section
      style="
        padding: 12px 14px;
        border-radius: var(--rd-island-radius);
        border: 1px solid var(--rd-border);
        background: var(--rd-panel-bg);
      "
    >
      <div style="font-size: 14px; font-weight: 700; margin-bottom: 4px">
        1. Shared <code>themeTokens</code>
      </div>
      <div style="font-size: 13px; opacity: 0.75; margin-bottom: 10px">
        Common defaults applied across every theme
      </div>
      <div style="display: grid; gap: 6px; font-size: 14px">
        {#each SHARED_THEME_TOKENS as item (item.key)}
          {@const isOverridden = overriddenKeys.has(item.key)}
          <div
            style="display: flex; justify-content: space-between; align-items: center; gap: 8px"
            style:opacity={isOverridden ? 0.55 : 1}
          >
            <code>{item.key}</code>
            <span style="display: flex; align-items: center; gap: 6px">
              <code style:text-decoration={isOverridden ? 'line-through' : undefined}>
                {item.value}
              </code>
              {#if isOverridden}
                <span style="font-size: 12px; color: var(--rd-accent)">
                  overridden
                </span>
              {/if}
            </span>
          </div>
        {/each}
      </div>
    </section>

    <section
      style="
        padding: 12px 14px;
        border-radius: var(--rd-island-radius);
        border: 1px solid var(--rd-border);
        background: var(--rd-panel-bg);
      "
    >
      <div style="font-size: 14px; font-weight: 700; margin-bottom: 4px">
        2. Active <code>themes.{activeTheme}</code>
      </div>
      <div style="font-size: 13px; opacity: 0.75; margin-bottom: 10px">
        Theme-specific tokens (overrides <code>themeTokens</code>)
      </div>
      <div style="display: grid; gap: 5px; font-size: 14px">
        {#each activeEntries as item (item.key)}
          <div
            style="display: flex; justify-content: space-between; align-items: center; gap: 8px"
          >
            <code>{item.key}</code>
            <span style="display: inline-flex; align-items: center; gap: 6px">
              {#if item.value.startsWith('#')}
                <span
                  style="width: 11px; height: 11px; border-radius: 3px; border: 1px solid var(--rd-border); display: inline-block"
                  style:background={item.value}
                ></span>
              {/if}
              <code>{item.value}</code>
            </span>
          </div>
        {/each}
      </div>
    </section>
  </div>

  <section>
    <div style="font-size: 14px; font-weight: 700; margin-bottom: 8px">
      3. Resolved CSS Swatches
    </div>
    <div
      style="
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(155px, 1fr));
        gap: 10px;
      "
    >
      {#each CSS_SWATCHES as token (token.name)}
        <div
          style="
            padding: 10px;
            border-radius: var(--rd-island-radius);
            border: 1px solid var(--rd-border);
            background: var(--rd-panel-bg);
          "
        >
          <div
            style="height: 24px; border-radius: 5px; margin-bottom: 8px; border: 1px solid var(--rd-border)"
            style:background={`var(${token.name})`}
          ></div>
          <div style="font-size: 14px; font-weight: 600">{token.label}</div>
          <code style="font-size: 13px; opacity: 0.8">{token.name}</code>
        </div>
      {/each}
    </div>
  </section>
</div>
