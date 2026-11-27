var e=`<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { viewId, viewSpec, params, controller }: RedDokiaViewRenderProps = $props();
<\/script>

<div style="padding: 20px">
  <h3>{viewSpec?.title ?? viewId} (<code>{viewId}</code>)</h3>
  <ul>
    <li>
      <code>params.entityName</code>:
      <strong>{params?.entityName ?? 'UnknownEntity'}</strong>
    </li>
    <li>
      <code>params.hp</code>: <strong>{params?.hp ?? 100}</strong>
    </li>
  </ul>
  <pre>{JSON.stringify(params ?? {}, null, 2)}</pre>
  <button
    type="button"
    onclick={() => controller.setViewDirty(viewId, !viewSpec?.dirty)}
  >
    Dirty: {viewSpec?.dirty ? 'ON' : 'OFF'}
  </button>
</div>
`;export{e as default};