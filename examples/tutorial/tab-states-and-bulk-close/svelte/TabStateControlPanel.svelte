<!--
  [EN] Controls `pinned`, `dirty`, `badge` at runtime via `controller` and safely closes clean tabs with `closeSavedViews()`.
  [KO] `pinned`, `dirty`, `badge` 상태를 런타임 제어하고 `closeSavedViews()`로 저장된 탭만 안전하게 닫습니다.
-->
<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { viewId, groupId, viewSchema, controller }: RedDokiaViewRenderProps = $props();

  const isPinned = $derived(Boolean(viewSchema?.pinned));
  const isDirty = $derived(Boolean(viewSchema?.dirty));
  const badge = $derived(viewSchema?.badge);
  const targetGroupId = $derived(groupId ?? 'contents');
</script>

<div style="padding: 20px">
  <h3>{viewSchema?.title ?? viewId}</h3>
  <ul>
    <li>
      <code>pinned: {String(isPinned)}</code> — Anchors the tab on the left of the tab bar
    </li>
    <li>
      <code>dirty: {String(isDirty)}</code> — Displays an unsaved indicator dot (<code>●</code>)
      {#if badge !== undefined}
        · <code>badge: {String(badge)}</code>
      {/if}
    </li>
    <li>
      <code>closeSavedViews(groupId)</code> — Closes clean tabs while protecting <code>pinned</code> and <code>dirty</code> tabs
    </li>
  </ul>

  <div style="font-size: 14px; font-weight: 600; opacity: 0.75; margin-bottom: 6px">
    1. Tab Metadata State
  </div>
  <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px">
    <button
      type="button"
      onclick={() => controller.togglePinView(viewId)}
    >
      Toggle Pin ({viewId})
    </button>
    <button
      type="button"
      onclick={() => controller.updateView(viewId, { dirty: !isDirty })}
    >
      Toggle Dirty ({viewId})
    </button>
    <button
      type="button"
      onclick={() =>
        controller.updateView(viewId, { badge: Number(badge ?? 0) + 1 })
      }
    >
      +1 Badge ({viewId})
    </button>
  </div>

  <div style="font-size: 14px; font-weight: 600; opacity: 0.75; margin-bottom: 6px">
    2. Bulk Close Actions
  </div>
  <div style="display: flex; gap: 8px; flex-wrap: wrap">
    <button
      type="button"
      onclick={() => controller.closeSavedViews(targetGroupId)}
    >
      Close Saved Tabs (closeSavedViews)
    </button>
    <button
      type="button"
      onclick={() => controller.closeOtherViews(targetGroupId, viewId)}
    >
      Close Others (closeOtherViews)
    </button>
    <button
      type="button"
      onclick={() => controller.resetLayout()}
    >
      Reopen All Tabs
    </button>
  </div>
</div>
