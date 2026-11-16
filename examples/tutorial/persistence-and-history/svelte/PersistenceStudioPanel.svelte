<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { controller, layoutState }: RedDokiaViewRenderProps = $props();
  let jsonText = $state('');
  let status = $state('Auto-saved via storageKey="reddokia-tutorial-persistence".');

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

<div style="padding: 20px">
  <h3>Persistence Studio</h3>
  <ul>
    <li>
      <code>storageKey="reddokia-tutorial-persistence"</code> auto-saves to
      <code>localStorage</code>
    </li>
    <li>{status}</li>
  </ul>
  <div style="display: flex; gap: 8px; flex-wrap: wrap">
    <button
      type="button"
      disabled={!canUndo}
      onclick={() => controller.undoLayout()}
    >
      ← Undo (Alt+Z)
    </button>
    <button
      type="button"
      disabled={!canRedo}
      onclick={() => controller.redoLayout()}
    >
      Redo (Alt+Shift+Z) →
    </button>
    <button type="button" onclick={handleExport}>Export JSON</button>
    <button type="button" onclick={handleImport}>Import JSON</button>
    <button type="button" onclick={() => controller.resetLayout()}>
      Reset Layout
    </button>
  </div>
  <textarea
    bind:value={jsonText}
    rows="6"
    placeholder='Click "Export JSON" to inspect serialized layout state...'
    style="width: 100%; box-sizing: border-box; margin-top: 10px"
  ></textarea>
</div>
