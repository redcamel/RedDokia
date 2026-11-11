<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives `viewId`, `viewSpec`, `groupId`, and `controller` props via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 `viewId`, `viewSpec`, `groupId`, `controller`를 주입받습니다
  let { viewId, viewSpec, groupId, controller }: RedDokiaViewRenderProps = $props();
</script>

<div class="rd-panel-root">
  <div class="rd-panel-row-between">
    <span class="rd-panel-title">{viewSpec?.title ?? viewId}</span>
    <!--
      [EN] Shows whether this tab is PINNED, DIRTY (unsaved), or SAVED
      [KO] 현재 탭의 고정(PINNED), 미저장(DIRTY), 저장됨(SAVED) 상태를 표시
    -->
    <span
      style="display: inline-flex; align-items: center; min-height: 26px; box-sizing: border-box; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; font-family: var(--rd-font-mono); background: var(--rd-group-header-bg); border: 1px solid var(--rd-border); color: var(--rd-accent-teal);"
    >
      {viewSpec?.pinned ? 'PINNED' : viewSpec?.dirty ? 'DIRTY (UNSAVED)' : 'SAVED'}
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
      onclick={() => controller.closeOtherViews(groupId ?? 'mru-group', viewId)}
    >
      closeOtherViews
    </button>
    <button
      type="button"
      class="rd-panel-btn rd-panel-btn--mono"
      onclick={() => controller.closeViewsToRight(groupId ?? 'mru-group', viewId)}
    >
      closeViewsToRight
    </button>
    <button
      type="button"
      class="rd-panel-btn rd-panel-btn--mono"
      onclick={() => controller.closeSavedViews(groupId ?? 'mru-group')}
    >
      closeSavedViews
    </button>
    <button
      type="button"
      class="rd-panel-btn rd-panel-btn--mono"
      onclick={() => controller.closeAllViews(groupId ?? 'mru-group')}
    >
      closeAllViews
    </button>
    <button
      type="button"
      style="min-height: 34px; padding: 8px 14px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; background: var(--rd-group-header-bg); font-family: var(--rd-font-mono); border: 1px solid var(--rd-accent); color: var(--rd-accent);"
      onclick={() => controller.resetLayout()}
    >
      Restore All Tabs
    </button>
  </div>
</div>
