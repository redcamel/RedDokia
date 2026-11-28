<!--
  [EN] Persists layouts automatically via `storageKey` and exports/restores snapshots via `exportLayoutJson()` / `importLayoutJson()`.
  [KO] `storageKey` 자동 저장과 `exportLayoutJson()` / `importLayoutJson()` 스냅샷 직렬화·복원을 시연합니다.
-->
<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { controller }: RedDokiaViewRenderProps = $props();
  let jsonText = $state('');
  let status = $state('Auto-saved via storageKey="reddokia-tutorial-persistence-v1".');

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
    const isRestored = controller.importLayoutJson(jsonText);
    status = isRestored
      ? 'Restored snapshot via importLayoutJson()!'
      : 'Invalid JSON.';
  }
</script>

<div
  style="
    height: 100%;
    display: flex;
    flex-direction: column;
    padding: 20px;
    box-sizing: border-box;
  "
>
  <h3 style="margin-top: 0">Persistence Studio</h3>
  <ul>
    <li>
      <code>storageKey="reddokia-tutorial-persistence-v1"</code> auto-saves to
      <code>localStorage</code>
    </li>
    <li>{status}</li>
  </ul>
  <div style="display: flex; gap: 8px; flex-wrap: wrap">
    <button type="button" onclick={handleExport}>Export JSON</button>
    <button type="button" onclick={handleImport}>Import JSON</button>
    <button type="button" onclick={() => controller.resetLayout()}>
      Reset Layout
    </button>
  </div>
  <textarea
    bind:value={jsonText}
    placeholder='Click "Export JSON" to inspect serialized layout state...'
    style="
      flex: 1;
      min-height: 160px;
      width: 100%;
      box-sizing: border-box;
      margin-top: 12px;
      resize: none;
      font-family: var(--rd-font-mono, monospace);
      font-size: 13px;
      line-height: 1.5;
    "
  ></textarea>
</div>
