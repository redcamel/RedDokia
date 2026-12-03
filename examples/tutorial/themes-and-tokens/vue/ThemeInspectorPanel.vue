<!--
  [EN] Inspects shared `themeTokens`, the active `themes[id]` definition, and the final resolved `--rd-*` CSS variables live.
  [KO] 공통 `themeTokens`, 현재 활성 테마 `themes[id]` 정의, 최종 적용된 `--rd-*` CSS 스와치를 구분해 실시간으로 보여줍니다.
-->
<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();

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

const activeTheme = computed(() => props.layoutState.themeId);
const activeShape = computed(() => {
  void props.layoutState;
  return props.controller.getPanelShape();
});
const activeEntries = computed(() => THEME_DEFINITIONS[activeTheme.value] ?? []);
const overriddenKeys = computed(
  () => new Set(activeEntries.value.map((entry) => entry.key))
);
</script>

<template>
  <div style="padding: 18px; line-height: 1.65; display: grid; gap: 16px">
    <div
      :style="{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '8px',
        padding: '8px 12px',
        borderRadius: activeShape === 'sharp' ? '0px' : 'var(--rd-island-radius)',
        border: '1px solid var(--rd-border)',
        background: 'var(--rd-panel-bg)',
        fontSize: '13.5px',
      }"
    >
      <span>
        Active <code>panelShape</code>: <strong>{{ activeShape }}</strong>
      </span>
      <code style="opacity: 0.8">
        {{
          activeShape === 'sharp'
            ? 'border-radius: 0px · shadow: none'
            : 'border-radius: var(--rd-island-radius)'
        }}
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
          <div
            v-for="item in SHARED_THEME_TOKENS"
            :key="item.key"
            :style="{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '8px',
              opacity: overriddenKeys.has(item.key) ? 0.55 : 1,
            }"
          >
            <code>{{ item.key }}</code>
            <span style="display: flex; align-items: center; gap: 6px">
              <code
                :style="{
                  textDecoration: overriddenKeys.has(item.key)
                    ? 'line-through'
                    : undefined,
                }"
              >
                {{ item.value }}
              </code>
              <span
                v-if="overriddenKeys.has(item.key)"
                style="font-size: 12px; color: var(--rd-accent)"
              >
                overridden
              </span>
            </span>
          </div>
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
          2. Active <code>themes.{{ activeTheme }}</code>
        </div>
        <div style="font-size: 13px; opacity: 0.75; margin-bottom: 10px">
          Theme-specific tokens (overrides <code>themeTokens</code>)
        </div>
        <div style="display: grid; gap: 5px; font-size: 14px">
          <div
            v-for="item in activeEntries"
            :key="item.key"
            style="
              display: flex;
              justify-content: space-between;
              align-items: center;
              gap: 8px;
            "
          >
            <code>{{ item.key }}</code>
            <span style="display: inline-flex; align-items: center; gap: 6px">
              <span
                v-if="item.value.startsWith('#')"
                :style="{
                  width: '11px',
                  height: '11px',
                  borderRadius: '3px',
                  background: item.value,
                  border: '1px solid var(--rd-border)',
                  display: 'inline-block',
                }"
              />
              <code>{{ item.value }}</code>
            </span>
          </div>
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
        <div
          v-for="token in CSS_SWATCHES"
          :key="token.name"
          style="
            padding: 10px;
            border-radius: var(--rd-island-radius);
            border: 1px solid var(--rd-border);
            background: var(--rd-panel-bg);
          "
        >
          <div
            :style="{
              height: '24px',
              borderRadius: '5px',
              marginBottom: '8px',
              background: `var(${token.name})`,
              border: '1px solid var(--rd-border)',
            }"
          />
          <div style="font-size: 14px; font-weight: 600">{{ token.label }}</div>
          <code style="font-size: 13px; opacity: 0.8">{{ token.name }}</code>
        </div>
      </div>
    </section>
  </div>
</template>
