var e=`<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let _props: RedDokiaViewRenderProps = $props();
  let count = $state(1);
<\/script>

<div style="padding: 20px">
  <h3>Monitor A</h3>
  <ul>
    <li>
      Live counter: <strong>{count}</strong>
    </li>
    <li>
      State stays intact when popped out via <code>popoutView()</code> and
      docked back
    </li>
  </ul>
  <button type="button" onclick={() => (count += 1)}>
    Increment (+1) — Preserved Across OS Window
  </button>
</div>
`;export{e as default};