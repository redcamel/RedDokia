<!--
  [EN] Compares global `groupActions` (left panel) against per-view `viewSchema.groupActions` (right panel).
  [KO] 전역 `groupActions`(좌측)와 개별 뷰 전용 `viewSchema.groupActions`(우측) 헤더 액션을 비교합니다.
-->
<script setup lang="ts">
import { type RedDokiaGroupActionsRenderProps } from 'reddokia/vue';
import slidersIcon from '../../../common/icons/sliders.svg?raw';
import sparklesIcon from '../../../common/icons/sparkles.svg?raw';

const props = defineProps<RedDokiaGroupActionsRenderProps>();

function handleToggleDirty() {
  if (!props.activeViewId) return;
  props.controller.updateView(props.activeViewId, { dirty: !props.viewSchema?.dirty });
}

function handleToggleHighlight() {
  if (!props.activeViewId) return;
  const isHighlighted = props.viewSchema?.icon === sparklesIcon;
  props.controller.updateView(props.activeViewId, {
    icon: isHighlighted ? slidersIcon : sparklesIcon,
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
      props.viewSchema?.icon === sparklesIcon
        ? 'Restore default icon'
        : 'Highlight tab icon'
    "
    data-testid="per-view-highlight-btn"
    @click="handleToggleHighlight"
  >
    ★
  </button>
</template>
