<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../panelStyles.css';

  let { controller, layoutState }: RedDokiaViewRenderProps = $props();
  let jsonText = $state('');
  let status = $state('Auto-saved via storageKey="reddokia-tutorial-step15".');

  let canUndo = $derived(layoutState ? controller.canUndo() : false);
  let canRedo = $derived(layoutState ? controller.canRedo() : false);

  function handleExport() {
    const exported = controller.exportLayoutJson();
    jsonText = exported;
    status = `Exported ${exported.length} chars. Move tabs, then click Import!`;
  }

  function handleImport() {
    if (!jsonText.trim()) {
      status = 'Click "Export JSON" first to capture a snapshot.';
      return;
    }
    const ok = controller.importLayoutJson(jsonText);
    status = ok
      ? 'Restored snapshot via importLayoutJson()!'
      : 'Invalid JSON.';
  }
</script>

<div class="rd-panel-root">
  <div class="rd-panel-title rd-panel-title--teal">
    Step 15 · Persistence &amp; History
  </div>
  <div class="rd-panel-row">
    <button
      type="button"
      class="rd-panel-btn"
      disabled={!canUndo}
      onclick={() => controller.undoLayout()}
    >
      ← Undo (Alt+Z)
    </button>
    <button
      type="button"
      class="rd-panel-btn"
      disabled={!canRedo}
      onclick={() => controller.redoLayout()}
    >
      Redo (Alt+Shift+Z) →
    </button>
  </div>
  <div class="rd-panel-row">
    <button
      type="button"
      class="rd-panel-btn rd-panel-btn--primary"
      onclick={handleExport}
    >
      Export JSON
    </button>
    <button type="button" class="rd-panel-btn" onclick={handleImport}>
      Import JSON
    </button>
    <button
      type="button"
      class="rd-panel-btn"
      onclick={() => controller.resetLayout()}
    >
      Reset Layout
    </button>
  </div>
  <div class="rd-panel-mono-meta">{status}</div>
  <textarea
    bind:value={jsonText}
    placeholder='Click "Export JSON" to inspect serialized layout state...'
    style="flex: 1; box-sizing: border-box; padding: 10px 12px; border-radius: 8px; border: 1px solid var(--rd-border); background: var(--rd-panel-bg); color: var(--rd-text-main); font-family: var(--rd-font-mono); font-size: 12px; line-height: 1.5; resize: none; outline: none; min-height: 120px;"
  ></textarea>
</div>
