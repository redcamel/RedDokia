<!--
  [EN] Compares global `groupActions` (left panel) against per-view `viewSchema.groupActions` (right panel).
  [KO] 전역 `groupActions`(좌측)와 개별 뷰 전용 `viewSchema.groupActions`(우측) 헤더 액션을 비교합니다.
-->
<script lang="ts">
  import type { RedDokiaGroupActionsRenderProps } from 'reddokia';

  let { groupId, activeViewId, views, controller }: RedDokiaGroupActionsRenderProps =
    $props();
  let nextNoteIndex = 1;

  function handleAddTab() {
    const templateId = activeViewId || views[0];
    if (!templateId) return;
    const noteIndex = nextNoteIndex++;
    controller.openView(`quick-note-${noteIndex}`, {
      templateId,
      targetGroupId: groupId,
      title: `Quick Note #${noteIndex}`,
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
