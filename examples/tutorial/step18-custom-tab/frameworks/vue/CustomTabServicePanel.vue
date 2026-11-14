<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives `viewId`, `viewSpec`, and `controller` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 `viewId`, `viewSpec`, `controller`를 주입받습니다
defineProps<RedDokiaViewRenderProps>();

const PRESETS = [
  { label: 'Healthy (9ms)', status: 'healthy', latency: '9ms' },
  { label: 'Warning (96ms)', status: 'warning', latency: '96ms' },
  { label: 'Critical (340ms)', status: 'critical', latency: '340ms' },
] as const;

const telemetryPillStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '26px',
  boxSizing: 'border-box',
  padding: '4px 10px',
  borderRadius: '999px',
  fontSize: '12px',
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-accent-teal)',
} as const;

const presetBtnIdleStyle = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
} as const;

const presetBtnActiveStyle = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-accent)',
  color: 'var(--rd-text-on-accent, #ffffff)',
  border: '1px solid var(--rd-accent)',
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
} as const;
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-row-between">
      <span class="rd-panel-title">{{ viewSpec?.title ?? viewId }}</span>
      <!--
        [EN] Current telemetry status & latency reflected in the tab header
        [KO] 탭 헤더와 동기화되는 현재 서비스 상태 및 응답 지연시간 표시
      -->
      <span :style="telemetryPillStyle">
        {{ String(viewSpec?.params?.status ?? 'healthy').toUpperCase() }} · {{ viewSpec?.params?.latency ?? '10ms' }}
      </span>
    </div>

    <div class="rd-panel-body">
      Each tab header is customized via the #tab scoped slot, injecting a live health dot, latency pill, and active gradient underline. Click below to mutate viewSpec.params in real time:
    </div>

    <div class="rd-panel-row">
      <!--
        [EN] Preset buttons updating `viewSpec.params` via `controller.updateView`
        [KO] `controller.updateView`를 통해 `viewSpec.params`를 즉시 변경하는 프리셋 버튼
      -->
      <button
        v-for="item in PRESETS"
        :key="item.status"
        type="button"
        :style="(viewSpec?.params?.status ?? 'healthy') === item.status ? presetBtnActiveStyle : presetBtnIdleStyle"
        @click="controller.updateView(viewId, { params: { status: item.status, latency: item.latency } })"
      >
        {{ item.label }}
      </button>
    </div>
  </div>
</template>
