<script setup lang="ts">
import { ref } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

defineProps<RedDokiaViewRenderProps>();
const exposure = ref(1.2);
</script>

<template>
  <div class="rd-panel-root">
    <strong class="rd-panel-subheading">Inspector A · PostFX</strong>
    <label
      style="padding: 14px 16px; border-radius: 10px; background: var(--rd-panel-bg); border: 1px solid var(--rd-border); display: flex; flex-direction: column; gap: 10px; color: var(--rd-text-muted); cursor: pointer;"
    >
      <span class="rd-panel-row-between">
        <span>Exposure</span>
        <strong style="font-size: 13px; line-height: 1.6; font-family: var(--rd-font-mono); font-variant-numeric: tabular-nums; color: var(--rd-text-main);">
          {{ Number(exposure).toFixed(1) }}
        </strong>
      </span>
      <input
        v-model.number="exposure"
        type="range"
        min="0"
        max="3"
        step="0.1"
        style="width: 100%; cursor: pointer;"
      />
    </label>
  </div>
</template>
