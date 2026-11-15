<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../panelStyles.css';

  let { viewId, groupId, viewSpec, controller }: RedDokiaViewRenderProps = $props();

  const isPinned = $derived(Boolean(viewSpec?.pinned));
  const isDirty = $derived(Boolean(viewSpec?.dirty));
  const badge = $derived(viewSpec?.badge);
</script>

<div class="rd-panel-root">
  <div class="rd-panel-row-between">
    <span class="rd-panel-title">{viewSpec?.title ?? viewId}</span>
    <div class="rd-panel-row">
      <span
        class="rd-panel-badge rd-panel-pill {isPinned
          ? 'rd-panel-badge--accent'
          : ''}"
      >
        pinned: {String(isPinned)}
      </span>
      <span
        class="rd-panel-badge rd-panel-pill {isDirty
          ? 'rd-panel-badge--warning'
          : 'rd-panel-badge--teal'}"
      >
        dirty: {String(isDirty)}
      </span>
      {#if badge !== undefined}
        <span class="rd-panel-badge rd-panel-pill rd-panel-badge--accent">
          badge: {String(badge)}
        </span>
      {/if}
    </div>
  </div>

  <div class="rd-panel-body">
    Pinned tabs stay anchored on the left and dirty tabs display an unsaved dot (●). Calling closeSavedViews(groupId) closes clean tabs while automatically protecting pinned and dirty tabs.
  </div>

  <div class="rd-panel-row">
    <button
      type="button"
      class="rd-panel-btn"
      onclick={() => controller.togglePinView(viewId)}
    >
      Toggle Pin ({viewId})
    </button>
    <button
      type="button"
      class="rd-panel-btn"
      onclick={() => controller.setViewDirty(viewId, !isDirty)}
    >
      Toggle Dirty ({viewId})
    </button>
    <button
      type="button"
      class="rd-panel-btn"
      onclick={() =>
        controller.updateView(viewId, { badge: Number(badge ?? 0) + 1 })}
    >
      +1 Badge ({viewId})
    </button>
  </div>

  <div class="rd-panel-row">
    <button
      type="button"
      class="rd-panel-btn rd-panel-btn--primary"
      onclick={() => controller.closeSavedViews(groupId ?? 'center')}
    >
      Close Saved Tabs (closeSavedViews)
    </button>
    <button
      type="button"
      class="rd-panel-btn"
      onclick={() => controller.closeOtherViews(groupId ?? 'center', viewId)}
    >
      Close Others (closeOtherViews)
    </button>
    <button
      type="button"
      class="rd-panel-btn"
      onclick={() => controller.resetLayout()}
    >
      Reopen All Tabs
    </button>
  </div>
</div>
