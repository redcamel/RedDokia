<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../panelStyles.css';

  let { viewId, viewSpec, controller }: RedDokiaViewRenderProps = $props();
  const isPreview = $derived(Boolean(viewSpec?.preview));
</script>

<div class="rd-panel-root">
  <div class="rd-panel-row-between">
    <span class="rd-panel-title">{viewSpec?.title ?? viewId}</span>
    <div class="rd-panel-row">
      <span
        class="rd-panel-badge rd-panel-pill {isPreview
          ? 'rd-panel-badge--teal'
          : 'rd-panel-badge--accent'}"
      >
        {isPreview ? 'preview: true (Italic)' : 'Permanent Tab'}
      </span>
      <span class="rd-panel-badge rd-panel-pill">
        renamable: true (F2)
      </span>
    </div>
  </div>

  <ul class="rd-panel-list">
    <li>
      {isPreview
        ? 'Preview tab (preview: true) — Single-click in Explorer reuses this italic slot; double-click to keep open'
        : 'Permanent tab — Stays open while browsing other files in Explorer'}
    </li>
    <li>
      Inline rename (<code class="rd-panel-inline-code">renamable: true</code>)
      — Press <code class="rd-panel-inline-code">F2</code> on the focused tab
      header or click Rename below
    </li>
  </ul>

  <div class="rd-panel-row">
    {#if isPreview}
      <button
        type="button"
        class="rd-panel-btn rd-panel-btn--primary"
        onclick={() => controller.promotePreviewView(viewId)}
      >
        Promote Preview Tab (promotePreviewView)
      </button>
    {/if}
    <button
      type="button"
      class="rd-panel-btn rd-panel-btn--mono"
      onclick={() => controller.renameView(viewId, 'RenamedFile.ts')}
    >
      Rename to &ldquo;RenamedFile.ts&rdquo;
    </button>
  </div>
</div>
