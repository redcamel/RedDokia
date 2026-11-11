<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives `viewId`, `viewSpec`, `groupId`, and `controller` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 `viewId`, `viewSpec`, `groupId`, `controller`를 주입받습니다
defineProps<RedDokiaViewRenderProps>();

const statusPillStyle = {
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
  color: 'var(--rd-accent-teal)',
} as const;

const restoreBtnStyle = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-group-header-bg)',
  fontFamily: 'var(--rd-font-mono)',
  border: '1px solid var(--rd-accent)',
  color: 'var(--rd-accent)',
} as const;
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-row-between">
      <span class="rd-panel-title">{{ viewSpec?.title ?? viewId }}</span>
      <!--
        [EN] Shows whether this tab is PINNED, DIRTY (unsaved), or SAVED
        [KO] 현재 탭의 고정(PINNED), 미저장(DIRTY), 저장됨(SAVED) 상태를 표시
      -->
      <span :style="statusPillStyle">
        {{ viewSpec?.pinned ? 'PINNED' : viewSpec?.dirty ? 'DIRTY (UNSAVED)' : 'SAVED' }}
      </span>
    </div>

    <div class="rd-panel-body">
      Switch between tabs to build MRU (Most-Recently-Used) history, then close the active tab or run bulk close actions below. Pinned tabs stay protected, and Close Saved preserves dirty tabs.
    </div>

    <div class="rd-panel-row">
      <!--
        [EN] Bulk close actions respecting `pinned` and `dirty` protection rules
        [KO] `pinned` 및 `dirty` 보호 규칙을 준수하는 일괄 탭 닫기 액션 버튼들
      -->
      <button
        type="button"
        class="rd-panel-btn rd-panel-btn--mono"
        @click="controller.closeOtherViews(groupId ?? 'mru-group', viewId)"
      >
        closeOtherViews
      </button>
      <button
        type="button"
        class="rd-panel-btn rd-panel-btn--mono"
        @click="controller.closeViewsToRight(groupId ?? 'mru-group', viewId)"
      >
        closeViewsToRight
      </button>
      <button
        type="button"
        class="rd-panel-btn rd-panel-btn--mono"
        @click="controller.closeSavedViews(groupId ?? 'mru-group')"
      >
        closeSavedViews
      </button>
      <button
        type="button"
        class="rd-panel-btn rd-panel-btn--mono"
        @click="controller.closeAllViews(groupId ?? 'mru-group')"
      >
        closeAllViews
      </button>
      <button
        type="button"
        :style="restoreBtnStyle"
        @click="controller.resetLayout()"
      >
        Restore All Tabs
      </button>
    </div>
  </div>
</template>
