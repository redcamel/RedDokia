<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../panelStyles.css';

  let { viewId, viewSpec, controller }: RedDokiaViewRenderProps = $props();

  const PRESETS = [
    { label: 'Healthy (9ms)', status: 'healthy', latency: '9ms' },
    { label: 'Warning (96ms)', status: 'warning', latency: '96ms' },
    { label: 'Critical (340ms)', status: 'critical', latency: '340ms' },
  ];

  const status = $derived((viewSpec?.params?.status as string) || 'healthy');
  const latency = $derived((viewSpec?.params?.latency as string) || '10ms');
</script>

<div class="rd-panel-root">
  <div class="rd-panel-row-between">
    <span class="rd-panel-title">{viewSpec?.title ?? viewId}</span>
    <span class="rd-panel-badge rd-panel-pill rd-panel-badge--teal">
      {status.toUpperCase()} · {latency}
    </span>
  </div>

  <div class="rd-panel-body">
    Tab headers are customized with renderTab (status dot + latency pill), group headers include a + New Tab button via renderGroupHeaderActions, and right-clicking a tab shows &ldquo;Toggle [VERIFIED] Tag&rdquo; from getTabContextMenuItems.
  </div>

  <div class="rd-panel-row">
    {#each PRESETS as item}
      <button
        type="button"
        class="rd-panel-btn rd-panel-btn--mono {status === item.status
          ? 'rd-panel-btn--primary'
          : ''}"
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
