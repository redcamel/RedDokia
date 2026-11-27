<!--
  [EN] Tracks live pixel dimensions (`width`, `height`) and tab visibility (`active`, `visible`) via props and `onViewResize`.
  [KO] 뷰 props(`width`, `height`, `active`, `visible`)와 `onViewResize`로 리사이즈·가시성 라이프사이클을 추적합니다.
-->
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
    {#each entries as [viewId, viewRect] (viewId)}
      <li>
        <code>{viewId}</code>: {Math.round(viewRect.width)} × {Math.round(viewRect.height)}px ({viewRect.visible ? 'visible' : 'hidden'})
      </li>
    {/each}
  </ul>
</div>
