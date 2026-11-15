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

  <ul class="rd-panel-list">
    <li>
      <code class="rd-panel-inline-code">renderTab</code> — Wraps
      <code class="rd-panel-inline-code">defaultTab</code> with a live status
      dot and latency badge
    </li>
    <li>
      <code class="rd-panel-inline-code">renderGroupHeaderActions</code> &amp;
      <code class="rd-panel-inline-code">onDuplicateView</code> — Adds
      <strong>+ New Tab</strong> and single-tab split cloning to group headers
    </li>
    <li>
      <code class="rd-panel-inline-code">getTabContextMenuItems</code> —
      Right-click any tab to run
      <strong>&ldquo;Toggle [VERIFIED] Tag&rdquo;</strong>
    </li>
  </ul>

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
