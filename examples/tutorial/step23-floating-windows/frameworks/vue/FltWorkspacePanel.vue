<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives `controller` and `layoutState` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 `controller`와 `layoutState`를 주입받습니다
defineProps<RedDokiaViewRenderProps>();

const stackCardStyle = {
  padding: '14px 16px',
  borderRadius: '10px',
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
} as const;

const monoReadoutStyle = {
  fontSize: '13px',
  lineHeight: 1.6,
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-text-main)',
} as const;
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-title rd-panel-title--teal">Step 23 · Floating Windows</div>
    <div class="rd-panel-row">
      <!--
        [EN] Detach a single tab or an entire dock group into a floating window
        [KO] 단일 탭 또는 도킹 그룹 전체를 플로팅 윈도우로 분리
      -->
      <button
        type="button"
        class="rd-panel-btn rd-panel-btn--primary"
        @click="controller.floatView('flt-inspector-a', { left: 60, top: 50, width: 320, height: 220 })"
      >
        floatView('flt-inspector-a')
      </button>
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.floatGroup('flt-tool-dock', { left: 90, top: 70, width: 360, height: 240 })"
      >
        floatGroup('flt-tool-dock')
      </button>
    </div>

    <template v-if="(layoutState.floatingGroups ?? []).length > 0">
      <div
        v-for="fg in layoutState.floatingGroups"
        :key="fg.id"
        :style="stackCardStyle"
      >
        <div :style="monoReadoutStyle">
          {{ fg.id }} · views: [{{ fg.views.join(', ') }}] · {{ Math.round(fg.width) }}×{{ Math.round(fg.height) }} px
        </div>
        <div class="rd-panel-row">
          <button
            type="button"
            class="rd-panel-btn"
            @click="controller.toggleFloatingCollapse(fg.id)"
          >
            {{ fg.collapsed ? 'Expand' : 'Roll-up' }}
          </button>
          <button
            type="button"
            class="rd-panel-btn"
            @click="controller.toggleFloatingMaximize(fg.id)"
          >
            {{ fg.maximized ? 'Restore' : 'Maximize' }}
          </button>
          <button
            type="button"
            class="rd-panel-btn"
            @click="controller.redockFloatingGroup(fg.id)"
          >
            Redock to Grid
          </button>
        </div>
      </div>
    </template>
    <div v-else class="rd-panel-body">
      No active floating windows. Click a button above or hold Alt while dragging a tab!
    </div>
  </div>
</template>
