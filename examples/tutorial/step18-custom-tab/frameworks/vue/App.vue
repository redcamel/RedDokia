<script setup lang="ts">
/**
 * [EN] Mounts the Custom Tab Renderer workspace in Vue 3 using the `#tab` scoped slot.
 * [KO] Vue 3 환경에서 `#tab` 슬롯으로 커스텀 탭 헤더를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step18LayoutSchema } from './layoutSchema';
import { step18ViewsSchema } from './viewsSchema';

function getDotColor(status?: unknown): string {
  if (status === 'critical') return 'var(--rd-color-danger, #fb7185)';
  if (status === 'warning') return 'var(--rd-color-warning, #fbbf24)';
  return 'var(--rd-color-success, #34d399)';
}
</script>

<template>
  <!--
    [EN] Pure grid mode with custom tab header rendering via `#tab` scoped slot
    [KO] `#tab` 슬롯으로 커스텀 탭 헤더 렌더러가 적용된 그리드 구동
  -->
  <RedDokia
    :views="step18ViewsSchema"
    :defaultLayout="step18LayoutSchema"
    :showTopBar="false"
    :showStatusBar="false"
    :showEdgeBars="false"
  >
    <template #tab="{ viewId, viewSpec, isActive, close }">
      <span
        :style="{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          flexShrink: 0,
          background: getDotColor(viewSpec?.params?.status),
        }"
      />
      <span class="rd-tab-title rd-tab__title">
        {{ viewSpec?.title ?? viewId }}
      </span>
      <span
        v-if="viewSpec?.params?.latency"
        style="
          padding: 1px 6px;
          border-radius: 5px;
          border: 1px solid var(--rd-border);
          background: var(--rd-panel-bg);
          color: var(--rd-text-muted);
          font-family: var(--rd-font-mono);
          font-size: 12px;
          font-weight: 600;
          line-height: 1.3;
        "
      >
        {{ viewSpec.params.latency }}
      </span>
      <button
        type="button"
        class="rd-tab-close rd-tab__btn rd-tab__btn--close"
        @click.stop="close()"
      >
        ×
      </button>
      <span
        v-if="isActive"
        style="
          position: absolute;
          left: 8px;
          right: 8px;
          bottom: 0;
          height: 2px;
          border-radius: 2px;
          background: linear-gradient(90deg, var(--rd-accent), var(--rd-accent-teal));
          pointer-events: none;
        "
      />
    </template>
  </RedDokia>
</template>
