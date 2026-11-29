<!--
  [EN] Minimal panel showing one tab state (`pinned`, `dirty`, `badge`, or `saved`) with a single focused toggle action.
  [KO] 각 탭 상태(`pinned`, `dirty`, `badge`, `saved`)를 설명하고 해당 상태의 단일 제어 버튼만 제공하는 패널입니다.
-->
<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { viewId, groupId, viewSchema, controller }: RedDokiaViewRenderProps = $props();

  const isPinned = $derived(Boolean(viewSchema?.pinned));
  const isDirty = $derived(Boolean(viewSchema?.dirty));
  const badge = $derived(Number(viewSchema?.badge ?? 0));
  const targetGroupId = $derived(groupId ?? 'contents');
</script>

<div style="padding: 18px; line-height: 1.65">
  <h3 style="margin: 0 0 8px">{viewSchema?.title ?? viewId}</h3>

  {#if viewId === 'pinned-tab'}
    <p style="margin: 0 0 12px; opacity: 0.85">
      This tab uses <code>pinned: {String(isPinned)}</code>. Pinned tabs stay
      anchored on the left and are protected from bulk close.
    </p>
    <div style="margin-bottom: 10px">
      <button type="button" onclick={() => controller.togglePinView(viewId)}>
        {isPinned ? 'Unpin Tab' : 'Pin Tab'}
      </button>
    </div>
    <p style="margin: 0; font-size: 14px; opacity: 0.65">
      You can also right-click any tab header to toggle Pin or run bulk close
      actions from the built-in context menu.
    </p>
  {:else if viewId === 'dirty-tab'}
    <p style="margin: 0 0 12px; opacity: 0.85">
      This tab uses <code>dirty: {String(isDirty)}</code>. Dirty tabs display an
      unsaved dot (<code>●</code>) and are skipped by
      <code>closeSavedViews()</code>.
    </p>
    <div style="margin-bottom: 10px">
      <button
        type="button"
        onclick={() => controller.updateView(viewId, { dirty: !isDirty })}
      >
        {isDirty ? 'Clear Dirty (●)' : 'Mark Dirty (●)'}
      </button>
    </div>
    <p style="margin: 0; font-size: 14px; opacity: 0.65">
      Drag tabs into one group and right-click a tab header to test
      <code>Close Saved</code> protection.
    </p>
  {:else if viewId === 'badge-tab'}
    <p style="margin: 0 0 12px; opacity: 0.85">
      This tab uses <code>badge: {badge}</code>. Use <code>badge</code> to
      render live counters or status markers directly on the tab header.
    </p>
    <div style="margin-bottom: 10px">
      <button
        type="button"
        onclick={() => controller.updateView(viewId, { badge: badge + 1 })}
      >
        +1 Badge ({badge})
      </button>
    </div>
    <p style="margin: 0; font-size: 14px; opacity: 0.65">
      Right-click any tab header to manage Pin and bulk close actions via the
      built-in context menu.
    </p>
  {:else}
    <p style="margin: 0 0 12px; opacity: 0.85">
      This tab is clean (not pinned, not dirty). Saved tabs are closed when
      <code>closeSavedViews(groupId)</code> runs.
    </p>
    <div style="margin-bottom: 10px">
      <button
        type="button"
        onclick={() => controller.closeSavedViews(targetGroupId)}
      >
        Close Saved Tabs
      </button>
    </div>
    <p style="margin: 0; font-size: 14px; opacity: 0.65">
      Right-click any tab header to run <code>Close Saved</code> or
      <code>Close Others</code> from the built-in context menu.
    </p>
  {/if}
</div>
