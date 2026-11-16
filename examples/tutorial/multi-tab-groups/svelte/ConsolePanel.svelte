<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { width, height, controller }: RedDokiaViewRenderProps = $props();
</script>

<div style="padding: 20px">
  <h3>Console</h3>
  <ul>
    <li>Slot: <code>bottom</code> ({Math.round(width)} × {Math.round(height)}px)</li>
    <li>
      Grouped with <code>Problems</code> inside
      <code>{"bottom: { views: ['console', 'problems'], activeViewId: 'problems' }"}</code>
    </li>
  </ul>
  <button type="button" onclick={() => controller.activateView('problems')}>
    Switch to Problems Tab
  </button>
</div>
