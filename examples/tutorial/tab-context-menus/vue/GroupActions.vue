<script setup lang="ts">
import type { RedDokiaGroupActionsRenderProps } from 'reddokia';

const props = defineProps<RedDokiaGroupActionsRenderProps>();
let noteSeq = 1;

function handleAddTab() {
  const templateId = props.activeViewId || props.views[0];
  if (!templateId) return;
  const n = noteSeq++;
  props.controller.openView(`quick-note-${n}`, {
    templateId,
    targetGroupId: props.groupId,
    title: `Quick Note #${n}`,
  });
}

function handleStarActive() {
  if (!props.activeViewId) return;
  props.controller.updateView(props.activeViewId, { badge: '★' });
}
</script>

<template>
  <button
    type="button"
    class="rd-group-action-btn"
    title="Add tab to this group"
    data-testid="custom-group-add-btn"
    @click="handleAddTab"
  >
    +
  </button>
  <button
    type="button"
    class="rd-group-action-btn"
    title="Star active tab"
    data-testid="custom-group-star-btn"
    @click="handleStarActive"
  >
    ★
  </button>
</template>
