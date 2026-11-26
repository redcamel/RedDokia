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

  function handleSplitRight() {
    controller.splitGroup(groupId, 'horizontal');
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
  title="Split group right"
  data-testid="custom-group-split-btn"
  onclick={handleSplitRight}
>
  ◫
</button>
