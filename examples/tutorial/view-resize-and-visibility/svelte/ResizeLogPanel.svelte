<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { width, height, geometry }: RedDokiaViewRenderProps = $props();
  let entries = $derived(Object.entries(geometry.viewRects));
</script>

<div style="padding: 20px">
  <h3>Geometry Monitor</h3>
  <p style="font-size: 13px; opacity: 0.85">
    Drag the divider between groups to inspect real-time
    <code>width</code> / <code>height</code> updates and
    <code>onViewResize</code> callbacks.
  </p>
  <ul>
    <li>
      This panel: <strong>{Math.round(width)} × {Math.round(height)}px</strong>
    </li>
    {#each entries as [id, v] (id)}
      <li>
        <code>{id}</code>: {Math.round(v.width)} × {Math.round(v.height)}px ({v.visible ? 'visible' : 'hidden'})
      </li>
    {/each}
  </ul>
</div>
