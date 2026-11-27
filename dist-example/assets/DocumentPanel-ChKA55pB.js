var e=`<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { viewId, viewSpec, controller }: RedDokiaViewRenderProps = $props();
<\/script>

<div style="padding: 20px">
  <h3>{viewSpec?.title ?? viewId}</h3>
  <p>
    Close all tabs in this <code>contents</code> group to trigger
    <code>renderEmptyContents</code>.
  </p>
  <button type="button" onclick={() => controller.closeAllViews()}>
    Close All Tabs
  </button>
</div>
`;export{e as default};