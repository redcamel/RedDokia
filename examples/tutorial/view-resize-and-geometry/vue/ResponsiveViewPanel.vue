<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();

const w = computed(() => Math.round(props.width));
const h = computed(() => Math.round(props.height));
const mode = computed(() =>
  w.value < 360 ? 'Compact' : w.value < 600 ? 'Standard' : 'Wide'
);
const modeColor = computed(() =>
  w.value < 360 ? '#f59e0b' : w.value < 600 ? '#3b82f6' : '#10b981'
);
</script>

<template>
  <div
    style="
      width: 100%;
      height: 100%;
      padding: 20px;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: 12px;
    "
  >
    <h3 style="margin: 0">
      Responsive Viewport — <span :style="{ color: modeColor }">{{ mode }}</span>
    </h3>
    <p style="margin: 0; opacity: 0.85">
      Size: <strong>{{ w }} × {{ h }}px</strong> · Active:
      <strong>{{ String(props.active) }}</strong> · Visible:
      <strong>{{ String(props.visible !== false) }}</strong>
    </p>
    <div
      :style="{
        flex: 1,
        minHeight: 0,
        borderRadius: '8px',
        border: `1px dashed ${modeColor}`,
        background: 'rgba(15, 18, 24, 0.55)',
        display: 'grid',
        placeItems: 'center',
        textAlign: 'center',
        padding: '16px',
      }"
    >
      <div>
        <div :style="{ fontSize: '24px', fontWeight: 700, color: modeColor }">
          {{ w }} × {{ h }}px
        </div>
        <div style="font-size: 13px; opacity: 0.75; margin-top: 4px">
          Breakpoint: {{ mode }} (&lt;360 Compact · &lt;600 Standard · ≥600 Wide)
        </div>
      </div>
    </div>
  </div>
</template>
