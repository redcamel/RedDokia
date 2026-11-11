<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives live `viewId`, `viewSpec`, and `controller` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 실시간 뷰 스펙(`viewSpec`)과 제어 API(`controller`)를 주입받습니다
const props = defineProps<RedDokiaViewRenderProps>();

const isDirty = computed(() => Boolean(props.viewSpec?.dirty));
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-row-between">
      <span class="rd-panel-title">{{ viewSpec?.title ?? viewId }}</span>
      <span
        :style="{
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
          color: isDirty ? 'var(--rd-accent-teal)' : 'var(--rd-text-muted)',
        }"
      >
        {{ isDirty ? 'dirty: true (Protected)' : 'dirty: false (Immediate Close)' }}
      </span>
    </div>

    <div class="rd-panel-body">
      Click the tab close button (● / ×) or press middle-click. Unsaved tabs intercept closure via an async Promise&lt;boolean&gt; guard in onBeforeCloseView.
    </div>

    <div class="rd-panel-row">
      <!--
        [EN] Toggle dirty flag to test guarded vs immediate tab closure
        [KO] 보호된 닫기(dirty: true)와 즉시 닫기(dirty: false) 비교를 위한 상태 토글
      -->
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.setViewDirty(viewId, !isDirty)"
      >
        Toggle Dirty ({{ isDirty ? 'Mark Saved' : 'Mark Unsaved' }})
      </button>
      <!--
        [EN] Attempt to close this tab (triggers `onBeforeCloseView` hook)
        [KO] 현재 탭 닫기 시도 (`onBeforeCloseView` 비동기 훅 실행)
      -->
      <button
        type="button"
        class="rd-panel-btn rd-panel-btn--primary"
        @click="controller.closeView(viewId)"
      >
        Attempt Close Tab
      </button>
      <button
        type="button"
        style="min-height: 34px; padding: 8px 14px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; border: 1px solid var(--rd-border); background: var(--rd-panel-bg); color: var(--rd-text-muted)"
        @click="controller.resetLayout()"
      >
        Reopen All
      </button>
    </div>
  </div>
</template>
