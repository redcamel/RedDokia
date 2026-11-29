<!--
  [EN] Compares global `tabContextMenu` (append) against per-view `viewSchema.tabContextMenu` (`mode: "replace"`).
  [KO] 전역 `tabContextMenu`(append)와 개별 뷰 `viewSchema.tabContextMenu`(`mode: "replace"`)를 비교합니다.
-->
<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { viewId, viewSchema }: RedDokiaViewRenderProps = $props();

  const title = $derived(viewSchema?.title ?? viewId);
  const hasViewMenu = $derived(Boolean(viewSchema?.tabContextMenu));
  const lastAction = $derived(
    (viewSchema?.params?.lastAction as string) || 'None yet'
  );
</script>

<div style="padding: 18px; line-height: 1.65">
  <h3 style="margin: 0 0 8px">{title}</h3>
  <p style="margin: 0 0 10px; opacity: 0.85">
    {#if hasViewMenu}
      This tab declares its own <code>viewSchema.tabContextMenu</code>
      (<code>&#123; mode: 'replace' &#125;</code>). Right-clicking the tab
      replaces the built-in menu with custom items only.
    {:else}
      This tab uses the global <code>tabContextMenu</code> prop on
      <code>&lt;RedDokia /&gt;</code> (<code>append</code> mode).
      Right-clicking the tab appends custom items below the built-in menu.
    {/if}
  </p>
  <p style="margin: 0 0 8px; font-size: 14px; opacity: 0.65">
    Right-click the left and right tab headers above to compare the menus.
  </p>
  <p style="margin: 0; font-size: 13px; opacity: 0.75">
    <strong>Last action:</strong> <code>{lastAction}</code>
  </p>
</div>
