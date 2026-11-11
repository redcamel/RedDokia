<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives live `width`, `height`, and `controller` props via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 실시간 크기(`width`, `height`)와 제어 API(`controller`)를 주입받습니다
  let { width, height, controller }: RedDokiaViewRenderProps = $props();
</script>

<div class="rd-panel-root rd-panel-root--between">
  <div>
    <div>
      <span class="rd-panel-badge rd-panel-badge--teal">ZERO LAYOUT-SHIFT OVERLAY DRAWERS</span>
    </div>
    <div class="rd-panel-hero">CenterStage Width: {Math.round(width)}px</div>
    <p class="rd-panel-body" style="margin-top: 10px">
      Open either Slide-Over Drawer below or from the EdgeBar — CenterStage stays at
      {Math.round(width)} × {Math.round(height)}px with 0px reflow!
    </p>
  </div>
  <div class="rd-panel-row">
    <button type="button" class="rd-panel-btn" onclick={() => controller.toggleEdgeSlot('left-top')}>
      Toggle Left Assets Drawer
    </button>
    <button type="button" class="rd-panel-btn" onclick={() => controller.toggleEdgeSlot('right-top')}>
      Toggle Right Copilot Drawer
    </button>
  </div>
</div>
