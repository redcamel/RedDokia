<!--
  [EN] Switches between built-in (`dark`, `light`) and custom (`ocean`, `warmPaper`) themes via `controller.setTheme()`.
  [KO] `controller.setTheme()`로 내장(`dark`, `light`) 및 커스텀(`ocean`, `warmPaper`) 테마를 실시간 전환합니다.
-->
<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();

const THEME_PRESETS = [
  { id: 'dark', label: 'Dark', meta: 'built-in · accent #818cf8 · radius 10px' },
  { id: 'light', label: 'Light', meta: 'built-in · accent #4f46e5 · radius 10px' },
  { id: 'ocean', label: 'Ocean', meta: 'base: dark · accent #38bdf8 · radius 16px' },
  { id: 'warmPaper', label: 'Warm Paper', meta: 'base: light · accent #b45309 · radius 6px' },
] as const;

// [EN] Read the active theme ID directly from reactive `layoutState.themeId`
// [KO] 반응형 `layoutState.themeId`에서 현재 활성 테마 ID를 읽어옵니다
const activeTheme = computed(() => props.layoutState.themeId);
const activePreset = computed(
  () =>
    THEME_PRESETS.find((preset) => preset.id === activeTheme.value) ??
    THEME_PRESETS[0]
);
</script>

<template>
  <div style="padding: 18px; line-height: 1.65">
    <h3 style="margin: 0 0 8px">Themes &amp; Token Cascade</h3>
    <p style="margin: 0 0 12px; opacity: 0.85">
      Active theme: <code>{{ activeTheme }}</code>. Switch built-in or custom
      <code>themes</code> via <code>controller.setTheme()</code>; shared
      <code>themeTokens</code> cascade underneath.
    </p>

    <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px">
      <button
        v-for="preset in THEME_PRESETS"
        :key="preset.id"
        type="button"
        :style="{
          fontWeight: activeTheme === preset.id ? 700 : 400,
          borderColor: activeTheme === preset.id ? 'var(--rd-accent)' : undefined,
        }"
        @click="controller.setTheme(preset.id)"
      >
        {{ preset.label }}
      </button>
    </div>

    <div
      style="
        padding: 10px 12px;
        margin-bottom: 12px;
        border-radius: var(--rd-island-radius);
        border: 1px solid var(--rd-border);
        background: var(--rd-group-header-bg);
        font-size: 14px;
        line-height: 1.6;
      "
    >
      <div style="font-weight: 600; margin-bottom: 4px">
        Cascade: <code>base</code> → <code>themeTokens</code> →
        <code>themes[id]</code>
      </div>
      <div style="opacity: 0.85">{{ activePreset.meta }}</div>
    </div>

    <p style="margin: 0; font-size: 14px; opacity: 0.65">
      Try switching between Ocean and Warm Paper to watch shared
      <code>themeTokens</code> get overridden in the inspector on the right.
    </p>
  </div>
</template>
