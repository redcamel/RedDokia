<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia/svelte';

  let { viewId, viewSchema, groupId }: RedDokiaViewRenderProps = $props();
  const isPerView = $derived(viewId === 'per-view-actions-tab');
</script>

<div style="padding: 18px; font-size: 13px; line-height: 1.65">
  <h3 style="margin: 0 0 8px">{viewSchema?.title || viewId}</h3>
  {#if isPerView}
    <p style="margin: 0 0 10px; opacity: 0.85">
      This tab declares its own <code>viewSchema.groupActions</code>. When
      active, the group header buttons switch to
      <strong>● (Toggle Dirty)</strong> and
      <strong>★ (Highlight Icon)</strong>.
    </p>
  {:else}
    <p style="margin: 0 0 10px; opacity: 0.85">
      This tab uses the global <code>groupActions</code> prop on
      <code>&lt;RedDokia /&gt;</code>. When active, the group header shows
      <strong>+ (Add Tab)</strong> and <strong>◫ (Split Right)</strong>.
    </p>
  {/if}
  <p style="margin: 0; font-size: 12px; opacity: 0.65">
    Switch between the two tabs to watch the right side of the header bar (
    <code>{groupId}</code>) update automatically.
  </p>
</div>
