<script setup lang="ts">
import type { RedDokiaLayoutState } from 'reddokia/vue';

defineProps<{
  layoutState: RedDokiaLayoutState;
}>();

const TOKEN_ITEMS = [
  { name: '--rd-editor-bg', label: 'Editor Background', isColor: true },
  { name: '--rd-panel-bg', label: 'Panel Background', isColor: true },
  { name: '--rd-accent', label: 'Primary Accent', isColor: true },
  { name: '--rd-border', label: 'Border Stroke', isColor: true },
  { name: '--rd-island-radius', label: 'Island Radius', isColor: false },
];
</script>

<template>
  <div style="padding: 14px; display: flex; flex-direction: column; gap: 10px; font-size: 12px; color: var(--rd-text-main)">
    <div style="display: flex; justify-content: space-between; align-items: center">
      <span style="font-weight: 700; font-size: 13px">CSS Token Preview</span>
      <span style="padding: 2px 8px; border-radius: 999px; background: color-mix(in srgb, var(--rd-accent) 16%, transparent); color: var(--rd-accent); font-size: 11px; font-weight: 600">
        {{ layoutState.themeId }}
      </span>
    </div>

    <div style="display: flex; flex-direction: column; gap: 8px">
      <div
        v-for="token in TOKEN_ITEMS"
        :key="token.name"
        style="display: flex; align-items: center; justify-content: space-between; padding: 8px 10px; border-radius: var(--rd-island-radius, 8px); background: var(--rd-editor-bg); border: 1px solid var(--rd-border)"
      >
        <div>
          <div style="font-weight: 600">{{ token.label }}</div>
          <code style="font-size: 11px; color: var(--rd-text-muted)">{{ token.name }}</code>
        </div>
        <span
          v-if="token.isColor"
          :style="{
            width: '24px',
            height: '24px',
            borderRadius: '6px',
            background: `var(${token.name})`,
            border: '1px solid var(--rd-border)',
            flexShrink: 0,
          }"
        />
        <span
          v-else
          style="padding: 3px 8px; border-radius: var(--rd-island-radius); border: 1.5px solid var(--rd-accent); font-size: 10.5px; color: var(--rd-accent); font-weight: 600"
        >
          radius
        </span>
      </div>
    </div>
  </div>
</template>
