<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { viewId, viewSpec, width, height, controller }: RedDokiaViewRenderProps = $props();
  const siblingId = $derived(viewId === 'editor-a' ? 'editor-b' : 'editor-a');
</script>

<div style="padding: 20px">
  <h3>{viewSpec?.title ?? viewId}</h3>
  <ul>
    <li>
      Stacked in <code>center: ['editor-a', 'editor-b']</code> (
      {Math.round(width)} × {Math.round(height)}px)
    </li>
    <li>Drag any tab header onto another tab bar to merge or reorder tabs</li>
  </ul>
  <div style="display: flex; gap: 8px; flex-wrap: wrap">
    <button type="button" onclick={() => controller.activateView(siblingId)}>
      Switch to {siblingId === 'editor-a' ? 'Editor A' : 'Editor B'}
    </button>
    <button type="button" onclick={() => controller.resetLayout()}>
      Reset Layout
    </button>
  </div>
</div>
