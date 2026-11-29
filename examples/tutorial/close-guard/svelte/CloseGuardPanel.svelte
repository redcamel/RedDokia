<script lang="ts">
  /**
   * [EN] Minimal panel comparing global `onBeforeCloseView` against per-view `viewSchema.onBeforeClose`.
   * [KO] 전역 `onBeforeCloseView`와 개별 뷰 `viewSchema.onBeforeClose` 동작을 비교하는 패널입니다.
   */
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { viewId, viewSchema }: RedDokiaViewRenderProps = $props();
  const hasViewGuard = $derived(typeof viewSchema?.onBeforeClose === 'function');
</script>

<div style="padding: 20px">
  <h3>{viewSchema?.title ?? viewId}</h3>
  <ul>
    {#if hasViewGuard}
      <li>
        Protected by <code>viewSchema.onBeforeClose</code> (overrides global guard)
      </li>
    {:else}
      <li>
        Protected by global <code>onBeforeCloseView</code> (async <code>Promise&lt;boolean&gt;</code> modal)
      </li>
    {/if}
    <li>
      Click the tab close button (<code>×</code>) above to test this guard.
    </li>
  </ul>
</div>
