<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives live `width` and `height` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 실시간 크기(`width`, `height`)를 주입받습니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-title rd-panel-title--teal">
      Step 30 · 120fps Direct-DOM Resize &amp; A11y
    </div>
    <div class="rd-panel-mono-card">
      Live <code class="rd-panel-inline-code">onViewResize</code> DOM Stream:<br />
      <span
        data-rsz-stream
        style="color: var(--rd-accent); font-weight: 700; font-size: 13px"
      >
        Drag any sash or use keyboard arrows...
      </span>
    </div>
    <div class="rd-panel-body">
      Updates
      <code class="rd-panel-inline-code">HTMLSpanElement.textContent</code>
      directly without reactive state overhead (0 heap re-renders during drag).
      Committed size:
      <strong>{{ Math.round(width) }} × {{ Math.round(height) }} px</strong>.
    </div>
  </div>
</template>
