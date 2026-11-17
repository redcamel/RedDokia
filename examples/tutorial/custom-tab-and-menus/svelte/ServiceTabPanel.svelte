<script lang="ts">
  import { RedDokiaIcons, type RedDokiaViewRenderProps } from 'reddokia';

  let { viewId, viewSpec, controller }: RedDokiaViewRenderProps = $props();

  const PRESETS = [
    {
      label: 'Healthy (9ms)',
      status: 'healthy',
      latency: '9ms',
      icon: RedDokiaIcons.CheckCircle2,
    },
    {
      label: 'Warning (96ms)',
      status: 'warning',
      latency: '96ms',
      icon: RedDokiaIcons.AlertCircle,
    },
    {
      label: 'Critical (340ms)',
      status: 'critical',
      latency: '340ms',
      icon: RedDokiaIcons.Flame,
    },
  ];

  const status = $derived((viewSpec?.params?.status as string) || 'healthy');
  const latency = $derived((viewSpec?.params?.latency as string) || '10ms');
</script>

<div style="padding: 20px">
  <h3>{viewSpec?.title ?? viewId} ({status.toUpperCase()} · {latency})</h3>
  <ul>
    <li>
      <code>renderGroupHeaderActions</code> — Adds the <code>+ New Tab</code> button to each group header
    </li>
    <li>
      <code>getTabContextMenuItems</code> — Right-click a tab to select <strong>Toggle [VERIFIED] Tag</strong>
    </li>
    <li>
      <code>onDuplicateView</code> — Splits a single-tab group by cloning the active service tab
    </li>
  </ul>

  <div style="display: flex; gap: 8px; flex-wrap: wrap">
    {#each PRESETS as item}
      <button
        type="button"
        onclick={() =>
          controller.updateView(viewId, {
            icon: item.icon,
            params: { status: item.status, latency: item.latency },
          })}
      >
        {item.label}
      </button>
    {/each}
  </div>
</div>
