<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives live `viewId`, `groupId`, `width`, `height`, and `controller` props via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 `viewId`, `groupId`, 크기(`width`, `height`), 제어 API(`controller`)를 주입받습니다
  let { viewId, groupId, width, height, controller }: RedDokiaViewRenderProps = $props();
</script>

<div class="rd-panel-root rd-panel-root--between">
  <div>
    <div>
      <span class="rd-panel-badge rd-panel-badge--teal">
        PROTECTED · centerStage: true
      </span>
    </div>
    <h4 class="rd-panel-title rd-panel-title--spaced">
      CenterStage Document ({viewId})
    </h4>
    <p class="rd-panel-body">
      Closing every document tab keeps this stage alive and renders custom
      <code class="rd-panel-inline-code">renderEmptyCenter</code> ({Math.round(width)} × {Math.round(height)}px).
    </p>
  </div>
  <div class="rd-panel-row">
    {#if groupId}
      <button type="button" class="rd-panel-btn" onclick={() => controller.closeAllViews(groupId)}>
        Close All Center Tabs
      </button>
    {/if}
    <button type="button" class="rd-panel-btn" onclick={() => controller.resetLayout()}>
      Reset Layout
    </button>
  </div>
</div>
