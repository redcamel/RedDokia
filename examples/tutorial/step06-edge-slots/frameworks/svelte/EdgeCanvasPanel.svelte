<script lang="ts">
  import type { EdgeSlot, RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives live `width`, `height`, and `controller` props via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 실시간 크기(`width`, `height`)와 제어 API(`controller`)를 주입받습니다
  let { width, height, controller }: RedDokiaViewRenderProps = $props();

  const slots: EdgeSlot[] = [
    'left-top',
    'left-bottom',
    'bottom',
    'right-top',
    'right-bottom',
  ];
</script>

<div class="rd-panel-root rd-panel-root--between">
  <div>
    <div>
      <span class="rd-panel-badge rd-panel-badge--accent">5-SLOT PERIPHERAL IDE SHELL</span>
    </div>
    <h4 class="rd-panel-title rd-panel-title--spaced">
      Center Canvas ({Math.round(width)} × {Math.round(height)}px)
    </h4>
    <p class="rd-panel-body">
      Click EdgeBar rail icons on the left/right stripes or toggle any slot below:
    </p>
  </div>
  <div class="rd-panel-row">
    {#each slots as slot}
      <button
        type="button"
        class="rd-panel-btn rd-panel-btn--mono"
        onclick={() => controller.toggleEdgeSlot(slot)}
      >
        {slot}
      </button>
    {/each}
  </div>
</div>
