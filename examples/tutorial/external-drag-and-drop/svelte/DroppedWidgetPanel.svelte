<!--
  [EN] Displays payload metadata (`source`, `kind`, `label`, `sizeKb`) injected when dropped via `startExternalDrag` or `onExternalNativeDrop`.
  [KO] `startExternalDrag` 또는 `onExternalNativeDrop`으로 드롭된 위젯/파일의 메타데이터(`params`)를 표시합니다.
-->
<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { viewId, viewSchema, params }: RedDokiaViewRenderProps = $props();
</script>

<div style="padding: 20px">
  <h3>
    {viewSchema?.title ?? viewId} (<code>{viewId}</code>)
  </h3>
  {#if params?.source === 'Initial Workspace'}
    <div
      style="
        margin-bottom: 14px;
        padding: 12px 14px;
        border-radius: 8px;
        border: 1px dashed var(--rd-accent);
        background: rgba(99, 102, 241, 0.08);
      "
    >
      <strong>Drop here to dock a new tab:</strong> drag any chip from the top
      <code>External Palette</code> (press &amp; drag, don't just click) or drop a
      real file from your OS file explorer.
    </div>
  {/if}
  <ul>
    <li>
      Source: <strong>{String(params?.source ?? 'Unknown')}</strong>
    </li>
    <li>
      Kind: <strong>{String(params?.kind ?? 'Widget')}</strong>
    </li>
    <li>
      Label: <strong>{String(params?.label ?? viewId)}</strong>
    </li>
    {#if params?.sizeKb !== undefined}
      <li>
        Size: <strong>{String(params.sizeKb)} KB</strong>
      </li>
    {/if}
  </ul>
  <pre>{JSON.stringify(params ?? {}, null, 2)}</pre>
</div>
