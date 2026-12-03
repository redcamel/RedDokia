<!--
  [EN] Switches between built-in (`dark`, `light`) and custom (`ocean`, `warmPaper`) themes via `controller.setTheme()` and toggles `panelShape` (`rounded` | `sharp`) via `controller.setPanelShape()`.
  [KO] `controller.setTheme()`로 내장·커스텀 테마를 전환하고 `controller.setPanelShape()`로 패널 모서리 형태(`rounded` | `sharp`)를 실시간 전환합니다.
-->
<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaPanelShape, RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();

const THEME_PRESETS = [
  { id: 'dark', label: 'Dark', meta: 'built-in · accent #818cf8 · radius 10px' },
  { id: 'light', label: 'Light', meta: 'built-in · accent #4f46e5 · radius 10px' },
  { id: 'ocean', label: 'Ocean', meta: 'base: dark · accent #38bdf8 · radius 16px' },
  { id: 'warmPaper', label: 'Warm Paper', meta: 'base: light · accent #b45309 · radius 6px' },
] as const;

const SHAPE_PRESETS: ReadonlyArray<{
  id: RedDokiaPanelShape;
  label: string;
  desc: string;
}> = [
  { id: 'rounded', label: 'Rounded', desc: 'Island radius + subtle shadow' },
  { id: 'sharp', label: 'Sharp', desc: '0px crisp square corners · flat' },
];

// [EN] Read the active theme ID and panel shape preset reactively
// [KO] 반응형 `layoutState.themeId`와 `controller.getPanelShape()`를 읽어옵니다
const activeTheme = computed(() => props.layoutState.themeId);
const activeShape = computed<RedDokiaPanelShape>(() => {
  void props.layoutState;
  return props.controller.getPanelShape();
});
const activePreset = computed(
  () =>
    THEME_PRESETS.find((preset) => preset.id === activeTheme.value) ??
    THEME_PRESETS[0]
);
const activeShapePreset = computed(
  () =>
    SHAPE_PRESETS.find((shape) => shape.id === activeShape.value) ??
    SHAPE_PRESETS[0]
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

    <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px">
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

    <h4 style="margin: 0 0 6px; font-size: 14px">
      Panel Shape (<code>panelShape</code>)
    </h4>
    <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px">
      <button
        v-for="shape in SHAPE_PRESETS"
        :key="shape.id"
        type="button"
        :style="{
          fontWeight: activeShape === shape.id ? 700 : 400,
          borderColor: activeShape === shape.id ? 'var(--rd-accent)' : undefined,
        }"
        @click="controller.setPanelShape(shape.id)"
      >
        {{ shape.label }}
      </button>
    </div>

    <div
      :style="{
        padding: '10px 12px',
        marginBottom: '12px',
        borderRadius: activeShape === 'sharp' ? '0px' : 'var(--rd-island-radius)',
        border: '1px solid var(--rd-border)',
        background: 'var(--rd-group-header-bg)',
        fontSize: '14px',
        lineHeight: 1.6,
      }"
    >
      <div style="font-weight: 600; margin-bottom: 4px">
        Cascade: <code>base</code> → <code>themeTokens</code> →
        <code>themes[id]</code>
      </div>
      <div style="opacity: 0.85">{{ activePreset.meta }}</div>
      <div style="opacity: 0.85; margin-top: 4px">
        Shape: <code>{{ activeShape }}</code> ({{ activeShapePreset.desc }})
      </div>
    </div>

    <p style="margin: 0; font-size: 14px; opacity: 0.65">
      Try switching themes and toggling <code>Rounded</code> /
      <code>Sharp</code> to compare island radius and square IDE corners live.
    </p>
  </div>
</template>
