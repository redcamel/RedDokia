<script setup lang="ts">
import { computed, ref } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();
const seq = ref(2);
const runtimeCount = computed(
  () => Object.keys(props.layoutState.runtimeViews ?? {}).length
);

function openOrFocusDragon() {
  props.controller.openView('entity-dragon', {
    templateId: 'entity-template',
    targetGroupId: 'contents',
    title: 'Dragon Boss',
    badge: 'BOSS',
    params: { entityName: 'DragonBoss', hp: 950 },
  });
}

function spawnCustomEntity() {
  const n = seq.value++;
  props.controller.openView(`entity-custom-${n}`, {
    templateId: 'entity-template',
    targetGroupId: 'contents',
    title: `Entity Detail #${n}`,
    params: { entityName: `ScoutDrone_${n}`, hp: 80 + n * 25 },
  });
}
</script>

<template>
  <div style="padding: 20px">
    <h3>Spawner</h3>
    <ul>
      <li>
        Fixed ID: click <code>Dragon Boss</code> again to focus the existing tab
        instead of duplicating it
      </li>
      <li>
        Dynamic clone: spawn unique views from <code>entity-template</code> with
        custom <code>params</code>
      </li>
      <li>
        Active runtime views: <strong>{{ runtimeCount }}</strong>
      </li>
    </ul>
    <div style="display: flex; gap: 8px; flex-wrap: wrap">
      <button
        type="button"
        @click="controller.openView('entity-template', { targetGroupId: 'contents' })"
      >
        Open / Focus PlayerRig
      </button>
      <button type="button" @click="openOrFocusDragon">
        Open / Focus Dragon Boss
      </button>
      <button type="button" @click="spawnCustomEntity">+ Spawn Entity Tab</button>
      <button
        type="button"
        @click="controller.toggleMaximizeGroup('contents')"
      >
        Maximize Contents
      </button>
    </div>
  </div>
</template>
