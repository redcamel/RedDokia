<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives live `width` and `controller` props via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 실시간 폭(`width`)과 제어 API(`controller`)를 주입받습니다
  let { width, controller }: RedDokiaViewRenderProps = $props();
</script>

<div class="rd-panel-root rd-panel-root--between">
  <div>
    <div>
      <span class="rd-panel-badge rd-panel-badge--teal">
        SLIDE-OVER · left-top ({Math.round(width)}px)
      </span>
    </div>
    <p class="rd-panel-body" style="margin-top: 10px">
      Floats above CenterStage without resizing WebGPU/Canvas viewports underneath.
    </p>
  </div>
  <div>
    <button
      type="button"
      class="rd-panel-btn"
      onclick={() => controller.toggleEdgeSlotDrawer('left-top')}
    >
      Switch Dock / Drawer Mode
    </button>
  </div>
</div>
