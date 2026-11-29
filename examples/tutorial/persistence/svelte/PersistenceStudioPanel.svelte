<!--
  [EN] Controls manual JSON snapshot export (`exportLayoutJson`), restore (`importLayoutJson`), and initial layout reset (`resetLayout`).
  [KO] 수동 JSON 스냅샷 내보내기(`exportLayoutJson`), 복원(`importLayoutJson`), 초기 레이아웃 복구(`resetLayout`)를 제어하는 패널입니다.
-->
<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { controller }: RedDokiaViewRenderProps = $props();
  let jsonText = $state('');
  let status = $state('Auto-saved via storageKey="reddokia-tutorial-persistence-v1".');

  function handleExport() {
    // [EN] Serialize the current workspace layout (splits, tabs, theme, floating) into a JSON snapshot
    // [KO] 현재 워크스페이스 배치(분할·탭·테마·플로팅)를 JSON 문자열 스냅샷으로 직렬화
    const exported = controller.exportLayoutJson();
    jsonText = exported;
    status = `Exported ${exported.length} chars. Move tabs, then click Import!`;
  }

  function handleImport() {
    if (!jsonText.trim()) {
      status = 'Click "Export JSON" first to capture a snapshot.';
      return;
    }
    // [EN] Restore the exact layout captured at export time (works with or without `storageKey`)
    // [KO] Export 시점의 레이아웃을 그대로 복원 (`storageKey` 유무와 무관하게 동작)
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
    padding: 18px;
    line-height: 1.65;
    box-sizing: border-box;
  "
>
  <h3 style="margin: 0 0 8px">Persistence Studio</h3>
  <p style="margin: 0 0 12px; opacity: 0.85">
    <code>storageKey="reddokia-tutorial-persistence-v1"</code> auto-saves every
    change to <code>localStorage</code>, while <code>exportLayoutJson()</code>
    and <code>importLayoutJson()</code> handle manual snapshots.
  </p>
  <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px">
    <button type="button" onclick={handleExport}>Export JSON</button>
    <button type="button" onclick={handleImport}>Import JSON</button>
    <button type="button" onclick={() => controller.resetLayout()}>
      Reset Layout
    </button>
  </div>
  <p style="margin: 0 0 12px; font-size: 14px; opacity: 0.65">{status}</p>
  <textarea
    bind:value={jsonText}
    placeholder='Click "Export JSON" to inspect serialized layout state...'
    style="
      flex: 1;
      min-height: 160px;
      width: 100%;
      box-sizing: border-box;
      resize: none;
      font-family: var(--rd-font-mono, monospace);
      font-size: 13px;
      line-height: 1.5;
    "
  ></textarea>
</div>
