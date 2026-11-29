<script lang="ts">
  /**
   * [EN] Minimal panel comparing global `onBeforeCloseView` against per-view `viewSchema.onBeforeClose`.
   * [KO] 전역 `onBeforeCloseView`와 개별 뷰 `viewSchema.onBeforeClose` 동작을 비교하는 패널입니다.
   */
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { viewId, viewSchema }: RedDokiaViewRenderProps = $props();
  const hasViewGuard = $derived(typeof viewSchema?.onBeforeClose === 'function');
</script>

<div style="padding: 18px; line-height: 1.65">
  <h3 style="margin: 0 0 8px">{viewSchema?.title ?? viewId}</h3>
  <p style="margin: 0 0 10px; opacity: 0.85">
    {#if hasViewGuard}
      This tab declares its own <code>viewSchema.onBeforeClose</code> guard.
      Clicking close (<code>×</code>) overrides the global modal with a per-view
      confirm prompt.
    {:else}
      This tab uses the global <code>onBeforeCloseView</code> prop on
      <code>&lt;RedDokia /&gt;</code>. Clicking close (<code>×</code>) opens an
      async <code>Promise&lt;boolean&gt;</code> confirmation modal.
    {/if}
  </p>
  <p style="margin: 0; font-size: 14px; opacity: 0.65">
    Both tabs start dirty (●). Click the close button (<code>×</code>) on the
    left and right tabs to compare both guards.
  </p>
</div>
