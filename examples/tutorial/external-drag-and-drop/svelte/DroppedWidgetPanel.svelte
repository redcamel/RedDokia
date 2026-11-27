<!--
  [EN] Connects external DOM items via `controller.startExternalDrag()` and OS/HTML5 drops via `onExternalNativeDrop`.
  [KO] 외부 DOM 요소는 `controller.startExternalDrag()`, OS/HTML5 파일 드롭은 `onExternalNativeDrop`으로 도킹합니다.
-->
<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { viewId, viewSchema, params }: RedDokiaViewRenderProps = $props();
</script>

<div style="padding: 20px">
  <h3>
    {viewSchema?.title ?? viewId} (<code>{viewId}</code>)
  </h3>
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
