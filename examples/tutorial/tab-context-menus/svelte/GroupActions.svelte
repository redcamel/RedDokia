<script lang="ts">
  import type { RedDokiaGroupActionsRenderProps } from 'reddokia';

  let { groupId, activeViewId, views, controller }: RedDokiaGroupActionsRenderProps =
    $props();
  let noteSeq = 1;

  function handleAddTab() {
    const templateId = activeViewId || views[0];
    if (!templateId) return;
    const n = noteSeq++;
    controller.openView(`quick-note-${n}`, {
      templateId,
      targetGroupId: groupId,
      title: `Quick Note #${n}`,
    });
  }

  function handleStarActive() {
    if (!activeViewId) return;
    controller.updateView(activeViewId, { badge: '★' });
  }
</script>

<button
  type="button"
  class="rd-group-action-btn"
  title="Add tab to this group"
  data-testid="custom-group-add-btn"
  onclick={handleAddTab}
>
  +
</button>
<button
  type="button"
  class="rd-group-action-btn"
  title="Star active tab"
  data-testid="custom-group-star-btn"
  onclick={handleStarActive}
>
  ★
</button>
