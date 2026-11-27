var e=`<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { viewId, viewSpec, groupId, controller }: RedDokiaViewRenderProps = $props();
<\/script>

<div style="padding: 20px">
  <h3>{viewSpec?.title ?? viewId} (<code>{groupId}</code>)</h3>
  <ul>
    <li>
      Drag this tab, resize splitters, or click below to record a layout
      snapshot in the Undo stack
    </li>
  </ul>
  <div style="display: flex; gap: 8px; flex-wrap: wrap">
    <button
      type="button"
      onclick={() => groupId && controller.splitGroup(groupId, 'vertical')}
    >
      Split Vertical
    </button>
    <button
      type="button"
      onclick={() => controller.floatView(viewId)}
    >
      Float Tab
    </button>
  </div>
</div>
`;export{e as default};