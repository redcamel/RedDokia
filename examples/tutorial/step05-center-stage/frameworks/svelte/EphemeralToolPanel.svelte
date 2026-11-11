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
      <span class="rd-panel-badge rd-panel-badge--warning">
        NORMAL GROUP · emptyBehavior: 'prune'
      </span>
    </div>
    <h4 class="rd-panel-title rd-panel-title--spaced">
      Auto-Pruning Group ({viewId})
    </h4>
    <p class="rd-panel-body">
      Close all tabs in this group and it vanishes automatically ({Math.round(width)} × {Math.round(height)}px).
    </p>
  </div>
  {#if groupId}
    <div>
      <button type="button" class="rd-panel-btn" onclick={() => controller.closeAllViews(groupId)}>
        Close All Tool Tabs (Prune)
      </button>
    </div>
  {/if}
</div>
