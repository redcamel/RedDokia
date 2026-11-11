<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives `viewId`, `viewSpec`, and `controller` props via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 `viewId`, `viewSpec`, `controller`를 주입받습니다
  let { viewId, viewSpec, controller }: RedDokiaViewRenderProps = $props();

  const PRESETS = [
    { label: 'Healthy (9ms)', status: 'healthy', latency: '9ms' },
    { label: 'Warning (96ms)', status: 'warning', latency: '96ms' },
    { label: 'Critical (340ms)', status: 'critical', latency: '340ms' },
  ] as const;

  let currentStatus = $derived(String(viewSpec?.params?.status ?? 'healthy'));
  let currentLatency = $derived(String(viewSpec?.params?.latency ?? '10ms'));
</script>

<div class="rd-panel-root">
  <div class="rd-panel-row-between">
    <span class="rd-panel-title">{viewSpec?.title ?? viewId}</span>
    <!--
      [EN] Current telemetry status & latency reflected in the tab header
      [KO] 탭 헤더와 동기화되는 현재 서비스 상태 및 응답 지연시간 표시
    -->
    <span
      style="display: inline-flex; align-items: center; min-height: 26px; box-sizing: border-box; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; font-family: var(--rd-font-mono); background: var(--rd-group-header-bg); border: 1px solid var(--rd-border); font-variant-numeric: tabular-nums; color: var(--rd-accent-teal);"
    >
      {currentStatus.toUpperCase()} · {currentLatency}
    </span>
  </div>

  <div class="rd-panel-body">
    Each tab header is customized via renderTab / mountTab, injecting a live health dot, latency pill, and active gradient underline. Click below to mutate viewSpec.params in real time:
  </div>

  <div class="rd-panel-row">
    <!--
      [EN] Preset buttons updating `viewSpec.params` via `controller.updateView`
      [KO] `controller.updateView`를 통해 `viewSpec.params`를 즉시 변경하는 프리셋 버튼
    -->
    {#each PRESETS as item (item.status)}
      <button
        type="button"
        style={currentStatus === item.status
          ? 'min-height: 34px; padding: 8px 14px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; background: var(--rd-accent); color: var(--rd-text-on-accent, #ffffff); border: 1px solid var(--rd-accent); font-family: var(--rd-font-mono); font-variant-numeric: tabular-nums;'
          : 'min-height: 34px; padding: 8px 14px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; background: var(--rd-group-header-bg); color: var(--rd-text-main); border: 1px solid var(--rd-border); font-family: var(--rd-font-mono); font-variant-numeric: tabular-nums;'}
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
