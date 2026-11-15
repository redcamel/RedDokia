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

  <div class="rd-panel-body">
    {isPreview
      ? 'Single-clicking files in Explorer reuses one italic preview slot. Double-click the tab or click Promote below to keep it open permanently.'
      : 'This tab is permanent and will stay open while browsing other files in Explorer. Press F2 on the tab header or click Rename below to change its title.'}
  </div>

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
