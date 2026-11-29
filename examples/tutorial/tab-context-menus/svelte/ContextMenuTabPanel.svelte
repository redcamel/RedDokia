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

<div style="padding: 20px">
  <h3>{title}</h3>
  <ul>
    <li>
      {#if hasViewMenu}
        Uses <code>viewSchema.tabContextMenu</code> (<code>mode: 'replace'</code>) — replaces built-in items with custom items only.
      {:else}
        Uses global <code>tabContextMenu</code> (<code>append</code>) — adds custom items below the built-in menu.
      {/if}
    </li>
    <li>Right-click the tab header above to test this menu.</li>
    <li>
      <strong>Last action:</strong> <code>{lastAction}</code>
    </li>
  </ul>
</div>
