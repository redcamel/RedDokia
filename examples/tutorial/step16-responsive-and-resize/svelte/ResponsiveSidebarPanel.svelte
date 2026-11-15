<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { viewId, viewSpec, width, height }: RedDokiaViewRenderProps = $props();
</script>

<div style="padding: 20px">
  <h3>{viewSpec?.title ?? viewId}</h3>
  <ul>
    <li>
      Size: <strong>{Math.round(width)} × {Math.round(height)} px</strong>
    </li>
    {#if viewId === 'left-sidebar'}
      <li>Auto-collapses when viewport width drops below <code>680px</code></li>
    {:else}
      <li>
        Auto-collapses first when viewport width drops below <code>920px</code>
      </li>
    {/if}
  </ul>
</div>
