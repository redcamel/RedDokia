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
      padding: 18px;
      line-height: 1.65;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
    "
  >
    <h3 style="margin: 0 0 8px">
      Responsive Viewport — <span :style="{ color: modeColor }">{{ mode }}</span>
    </h3>
    <p style="margin: 0 0 12px; opacity: 0.85">
      <code>RedDokiaViewRenderProps</code> automatically injects
      <code>width</code>, <code>height</code>, <code>active</code>, and
      <code>visible</code> — currently <strong>{{ w }} × {{ h }}px</strong>
      (active: <strong>{{ String(props.active) }}</strong>, visible:
      <strong>{{ String(props.visible !== false) }}</strong>).
    </p>
    <div
      :style="{
        flex: 1,
        minHeight: 0,
        marginBottom: '10px',
        borderRadius: '8px',
        border: `1px dashed ${modeColor}`,
        background: 'var(--rd-group-header-bg)',
        color: 'var(--rd-text-main)',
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
    <p style="margin: 0; font-size: 14px; opacity: 0.65">
      Try dragging the center divider left and right to cross the 360px and
      600px breakpoints.
    </p>
  </div>
</template>
