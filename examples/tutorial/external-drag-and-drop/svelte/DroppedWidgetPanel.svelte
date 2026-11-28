<!--
  [EN] Displays payload metadata (`params`) injected when a widget is docked via `startExternalDrag()`.
  [KO] `startExternalDrag()`로 도킹된 위젯의 메타데이터(`params`)를 표시합니다.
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
    <p>
      Press and drag <strong>Chart Widget</strong> from the top bar onto any
      edge or center docking zone.
    </p>
  {/if}
  <pre>{JSON.stringify(params ?? {}, null, 2)}</pre>
</div>
