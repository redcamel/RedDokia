var e=`<script setup lang="ts">
import type { RedDokiaGroupActionsRenderProps } from 'reddokia';

const props = defineProps<RedDokiaGroupActionsRenderProps>();
let nextNoteIndex = 1;

function handleAddTab() {
  const templateId = props.activeViewId || props.views[0];
  if (!templateId) return;
  const noteIndex = nextNoteIndex++;
  props.controller.openView(\`quick-note-\${noteIndex}\`, {
    templateId,
    targetGroupId: props.groupId,
    title: \`Quick Note #\${noteIndex}\`,
  });
}

function handleSplitRight() {
  props.controller.splitGroup(props.groupId, 'horizontal');
}
<\/script>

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
    title="Split group right"
    data-testid="custom-group-split-btn"
    @click="handleSplitRight"
  >
    ◫
  </button>
</template>
`;export{e as default};