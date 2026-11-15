<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../panelStyles.css';

  // [EN] Receives live `width`, `height`, and `controller` props via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 실시간 크기(`width`, `height`)와 제어 API(`controller`)를 주입받습니다
  let { width, height, controller }: RedDokiaViewRenderProps = $props();
</script>

<div class="rd-panel-root rd-panel-root--between">
  <div>
    <div>
      <span class="rd-panel-badge rd-panel-badge--accent">
        SLIDE-OVER DRAWER · right-top
      </span>
    </div>
    <h4 class="rd-panel-title rd-panel-title--spaced">
      AI Drawer ({Math.round(width)} × {Math.round(height)}px)
    </h4>
    <p class="rd-panel-body">
      Floats over the workspace as an overlay drawer without triggering a layout reflow on the center editor.
    </p>
  </div>
  <div>
    <button
      type="button"
      class="rd-panel-btn"
      onclick={() => controller.toggleEdgeSlot('right-top')}
    >
      Close Drawer
    </button>
  </div>
</div>
