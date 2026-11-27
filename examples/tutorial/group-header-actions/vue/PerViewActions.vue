<script setup lang="ts">
import { RedDokiaIcons, type RedDokiaGroupActionsRenderProps } from 'reddokia/vue';

const props = defineProps<RedDokiaGroupActionsRenderProps>();

function handleToggleDirty() {
  if (!props.activeViewId) return;
  props.controller.setViewDirty(props.activeViewId, !props.viewSchema?.dirty);
}

function handleToggleHighlight() {
  if (!props.activeViewId) return;
  const isHighlighted = props.viewSchema?.icon === RedDokiaIcons.Sparkles;
  props.controller.updateView(props.activeViewId, {
    icon: isHighlighted ? RedDokiaIcons.Sliders : RedDokiaIcons.Sparkles,
  });
}
</script>

<template>
  <button
    type="button"
    class="rd-group-action-btn"
    :title="props.viewSchema?.dirty ? 'Mark tab saved' : 'Mark tab dirty'"
    data-testid="per-view-dirty-btn"
    @click="handleToggleDirty"
  >
    ●
  </button>
  <button
    type="button"
    class="rd-group-action-btn"
    :title="
      props.viewSchema?.icon === RedDokiaIcons.Sparkles
        ? 'Restore default icon'
        : 'Highlight tab icon'
    "
    data-testid="per-view-highlight-btn"
    @click="handleToggleHighlight"
  >
    ★
  </button>
</template>
