<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { viewId, viewSpec, controller }: RedDokiaViewRenderProps = $props();

  const PRESETS = [
    { label: 'Healthy (9ms)', status: 'healthy', latency: '9ms' },
    { label: 'Warning (96ms)', status: 'warning', latency: '96ms' },
    { label: 'Critical (340ms)', status: 'critical', latency: '340ms' },
  ];

  const status = $derived((viewSpec?.params?.status as string) || 'healthy');
  const latency = $derived((viewSpec?.params?.latency as string) || '10ms');
</script>

<div style="padding: 20px">
  <h3>{viewSpec?.title ?? viewId} ({status.toUpperCase()} · {latency})</h3>
  <ul>
    <li>
      <code>renderTab</code> — Renders a live status dot and latency badge on each tab header
    </li>
    <li>
      <code>renderGroupHeaderActions</code> — Adds the <code>+ New Tab</code> button to each group header
    </li>
    <li>
      <code>getTabContextMenuItems</code> — Right-click a tab to select <strong>Toggle [VERIFIED] Tag</strong>
    </li>
  </ul>

  <div style="display: flex; gap: 8px; flex-wrap: wrap">
    {#each PRESETS as item}
      <button
        type="button"
        onclick={() =>
          controller.updateView(viewId, {
            params: { status: item.status, latency: item.latency },
          })}
      >
        {item.label}
      </button>
    {/each}
  </div>
</div>
