<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives `viewId`, `viewSpec`, `params`, and `controller` via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 `viewId`, `viewSpec`, `params`, `controller`를 주입받습니다
defineProps<RedDokiaViewRenderProps>();

const paramsPreStyle = {
  padding: '14px 16px',
  borderRadius: '10px',
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: '13px',
  lineHeight: 1.65,
  fontVariantNumeric: 'tabular-nums',
  margin: 0,
  overflow: 'auto',
} as const;
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-row-between">
      <div class="rd-panel-row">
        <strong class="rd-panel-subheading">{{ viewSpec?.title ?? viewId }}</strong>
        <span class="rd-panel-badge">{{ viewId }}</span>
      </div>
      <!--
        [EN] Toggle the unsaved (`dirty`) indicator on this specific tab instance
        [KO] 현재 탭 인스턴스의 미저장(`dirty`) 표시 상태 토글
      -->
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.setViewDirty(viewId, !viewSpec?.dirty)"
      >
        Toggle Dirty ({{ viewSpec?.dirty ? 'ON' : 'OFF' }})
      </button>
    </div>
    <pre :style="paramsPreStyle">{{ JSON.stringify(params ?? {}, null, 2) }}</pre>
  </div>
</template>
