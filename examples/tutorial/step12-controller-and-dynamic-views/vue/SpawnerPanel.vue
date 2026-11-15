<script setup lang="ts">
import { computed, ref } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

const props = defineProps<RedDokiaViewRenderProps>();
const seq = ref(2);
const runtimeCount = computed(
  () => Object.keys(props.layoutState.runtimeViews ?? {}).length
);

function spawnDragon() {
  props.controller.openView('entity-dragon', {
    templateId: 'entity-template',
    targetGroupId: 'center',
    title: 'Dragon Boss',
    badge: 'BOSS',
    renamable: true,
    params: { entityName: 'DragonBoss', hp: 950 },
  });
}

function spawnCustomEntity() {
  const n = seq.value++;
  props.controller.openView(`entity-custom-${n}`, {
    templateId: 'entity-template',
    targetGroupId: 'center',
    title: `Entity #${n}`,
    renamable: true,
    params: { entityName: `ScoutDrone_${n}`, hp: 80 + n * 25 },
  });
}
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-title rd-panel-title--teal">
      Step 12 · Controller &amp; Dynamic Views
    </div>
    <div class="rd-panel-body">
      Clone <code class="rd-panel-inline-code">entity-template</code> with custom
      <code class="rd-panel-inline-code">params</code> or drive group focus:
    </div>
    <button
      type="button"
      class="rd-panel-btn rd-panel-btn--primary"
      @click="spawnDragon"
    >
      + Open "Dragon Boss" (HP 950)
    </button>
    <button type="button" class="rd-panel-btn" @click="spawnCustomEntity">
      + Spawn Entity #{{ seq }} (params)
    </button>
    <div class="rd-panel-row">
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.focusAdjacentGroup('right')"
      >
        Focus Right →
      </button>
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.toggleMaximizeGroup('center')"
      >
        Maximize Center
      </button>
    </div>
    <div class="rd-panel-mono-card">
      runtimeViews: <strong>{{ runtimeCount }}</strong>
    </div>
  </div>
</template>
