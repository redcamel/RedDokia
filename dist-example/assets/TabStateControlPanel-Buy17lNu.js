var e=`<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();

const isPinned = computed(() => Boolean(props.viewSpec?.pinned));
const isDirty = computed(() => Boolean(props.viewSpec?.dirty));
const badge = computed(() => props.viewSpec?.badge);
const targetGroupId = computed(() => props.groupId ?? 'contents');

function toggleDirty() {
  props.controller.setViewDirty(props.viewId, !isDirty.value);
}

function incrementBadge() {
  const nextCount = Number(badge.value ?? 0) + 1;
  props.controller.updateView(props.viewId, { badge: nextCount });
}
<\/script>

<template>
  <div style="padding: 20px">
    <h3>{{ viewSpec?.title ?? viewId }}</h3>
    <ul>
      <li>
        <code>pinned: {{ String(isPinned) }}</code> — Anchors the tab on the left of the tab bar
      </li>
      <li>
        <code>dirty: {{ String(isDirty) }}</code> — Displays an unsaved indicator dot (<code>●</code>)
        <template v-if="badge !== undefined">
          · <code>badge: {{ String(badge) }}</code>
        </template>
      </li>
      <li>
        <code>closeSavedViews(groupId)</code> — Closes clean tabs while protecting <code>pinned</code> and <code>dirty</code> tabs
      </li>
    </ul>

    <div style="font-size: 12px; font-weight: 600; opacity: 0.75; margin-bottom: 6px">
      1. Tab Metadata State
    </div>
    <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px">
      <button type="button" @click="controller.togglePinView(viewId)">
        Toggle Pin ({{ viewId }})
      </button>
      <button type="button" @click="toggleDirty">
        Toggle Dirty ({{ viewId }})
      </button>
      <button type="button" @click="incrementBadge">
        +1 Badge ({{ viewId }})
      </button>
    </div>

    <div style="font-size: 12px; font-weight: 600; opacity: 0.75; margin-bottom: 6px">
      2. Bulk Close Actions
    </div>
    <div style="display: flex; gap: 8px; flex-wrap: wrap">
      <button type="button" @click="controller.closeSavedViews(targetGroupId)">
        Close Saved Tabs (closeSavedViews)
      </button>
      <button type="button" @click="controller.closeOtherViews(targetGroupId, viewId)">
        Close Others (closeOtherViews)
      </button>
      <button type="button" @click="controller.resetLayout()">
        Reopen All Tabs
      </button>
    </div>
  </div>
</template>
`;export{e as default};