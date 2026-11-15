<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

const props = defineProps<RedDokiaViewRenderProps>();
const floatingGroups = computed(() => props.layoutState.floatingGroups ?? []);
</script>

<template>
  <div class="rd-panel-root">
    <strong class="rd-panel-subheading">Floating Window Controls</strong>
    <div class="rd-panel-row">
      <button
        type="button"
        class="rd-panel-btn rd-panel-btn--primary"
        @click="
          controller.floatView('stateful-canvas', {
            left: 60,
            top: 48,
            width: 360,
            height: 250,
          })
        "
      >
        floatView('stateful-canvas')
      </button>
      <button
        type="button"
        class="rd-panel-btn"
        @click="
          controller.floatGroup('right', {
            left: 110,
            top: 80,
            width: 320,
            height: 220,
          })
        "
      >
        floatGroup('right')
      </button>
    </div>

    <template v-if="floatingGroups.length > 0">
      <div
        v-for="fg in floatingGroups"
        :key="fg.id"
        class="rd-panel-mono-card"
      >
        <div>
          <strong>{{ fg.id }}</strong> · [{{ fg.views.join(', ') }}]
        </div>
        <div class="rd-panel-row" style="margin-top: 8px">
          <button
            type="button"
            class="rd-panel-btn"
            @click="controller.toggleFloatingCollapse(fg.id)"
          >
            {{ fg.collapsed ? 'Expand' : 'Roll-up' }}
          </button>
          <button
            type="button"
            class="rd-panel-btn"
            @click="controller.redockFloatingGroup(fg.id)"
          >
            Redock
          </button>
        </div>
      </div>
    </template>
    <div v-else class="rd-panel-body">
      No active floating windows. Click a button above or
      <code class="rd-panel-inline-code">Alt + Drag</code> a tab!
    </div>
  </div>
</template>
