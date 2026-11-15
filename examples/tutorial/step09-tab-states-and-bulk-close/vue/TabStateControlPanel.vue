<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

const props = defineProps<RedDokiaViewRenderProps>();

const isPinned = computed(() => Boolean(props.viewSpec?.pinned));
const isDirty = computed(() => Boolean(props.viewSpec?.dirty));
const badge = computed(() => props.viewSpec?.badge);

function toggleDirty() {
  props.controller.setViewDirty(props.viewId, !isDirty.value);
}

function incrementBadge() {
  const nextCount = Number(badge.value ?? 0) + 1;
  props.controller.updateView(props.viewId, { badge: nextCount });
}
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-row-between">
      <span class="rd-panel-title">{{ viewSpec?.title ?? viewId }}</span>
      <div class="rd-panel-row">
        <span
          class="rd-panel-badge rd-panel-pill"
          :class="isPinned ? 'rd-panel-badge--accent' : ''"
        >
          pinned: {{ String(isPinned) }}
        </span>
        <span
          class="rd-panel-badge rd-panel-pill"
          :class="isDirty ? 'rd-panel-badge--warning' : 'rd-panel-badge--teal'"
        >
          dirty: {{ String(isDirty) }}
        </span>
        <span
          v-if="badge !== undefined"
          class="rd-panel-badge rd-panel-pill rd-panel-badge--accent"
        >
          badge: {{ String(badge) }}
        </span>
      </div>
    </div>

    <div class="rd-panel-body">
      Pinned tabs stay anchored on the left and dirty tabs display an unsaved dot (●). Calling closeSavedViews(groupId) closes clean tabs while automatically protecting pinned and dirty tabs.
    </div>

    <div class="rd-panel-row">
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.togglePinView(viewId)"
      >
        Toggle Pin ({{ viewId }})
      </button>
      <button
        type="button"
        class="rd-panel-btn"
        @click="toggleDirty"
      >
        Toggle Dirty ({{ viewId }})
      </button>
      <button
        type="button"
        class="rd-panel-btn"
        @click="incrementBadge"
      >
        +1 Badge ({{ viewId }})
      </button>
    </div>

    <div class="rd-panel-row">
      <button
        type="button"
        class="rd-panel-btn rd-panel-btn--primary"
        @click="controller.closeSavedViews(groupId ?? 'center')"
      >
        Close Saved Tabs (closeSavedViews)
      </button>
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.closeOtherViews(groupId ?? 'center', viewId)"
      >
        Close Others (closeOtherViews)
      </button>
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.resetLayout()"
      >
        Reopen All Tabs
      </button>
    </div>
  </div>
</template>
