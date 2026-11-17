<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { viewId, viewSpec, controller }: RedDokiaViewRenderProps = $props();
  const isPreview = $derived(Boolean(viewSpec?.preview));
</script>

<div style="padding: 20px">
  <h3>{viewSpec?.title ?? viewId}</h3>
  <ul>
    <li>
      <code>preview: {String(isPreview)}</code> —
      {isPreview
        ? 'Transient italic preview slot (reused on 1-click in Explorer; double-click tab to keep open)'
        : 'Permanent tab (kept open when browsing other files)'}
    </li>
    <li>
      <code>updateView(id, &#123; title &#125;)</code> — Updates the tab title programmatically at runtime
    </li>
  </ul>
  <div style="display: flex; gap: 8px; flex-wrap: wrap">
    {#if isPreview}
      <button
        type="button"
        onclick={() => controller.promotePreviewView(viewId)}
      >
        Promote Preview Tab (promotePreviewView)
      </button>
    {/if}
    <button
      type="button"
      onclick={() =>
        controller.updateView(viewId, { title: 'RenamedFile.ts' })}
    >
      Rename to &ldquo;RenamedFile.ts&rdquo;
    </button>
  </div>
</div>
