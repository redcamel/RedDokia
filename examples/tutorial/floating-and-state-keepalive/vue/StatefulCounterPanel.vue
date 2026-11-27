<!--
  [EN] Detaches tabs into floating windows (`floatView` / `Alt+Drag`) without unmounting live component state.
  [KO] `floatView` 또는 `Alt+드래그`로 탭을 플로팅 창으로 분리해도 컴포넌트 내부 상태가 유지(Zero-Unmount)됩니다.
-->
<script setup lang="ts">
import { computed, ref } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();
const count = ref(1);
const note = ref('Draft shader parameters...');

const floatingGroup = computed(() =>
  (props.layoutState.floatingGroups ?? []).find((group) =>
    group.views.includes(props.viewId)
  )
);
</script>

<template>
  <div style="padding: 20px">
    <h3>Stateful Counter</h3>
    <ul>
      <li>
        Counter: <strong>{{ count }}</strong>
      </li>
      <li>
        Host group:
        <strong>{{
          floatingGroup ? `${floatingGroup.id} (Floating)` : groupId
        }}</strong>
      </li>
      <li>
        Hold <code>Alt</code> while dragging any tab to tear it off into a
        floating window
      </li>
    </ul>
    <div style="display: flex; gap: 8px; flex-wrap: wrap">
      <input
        v-model="note"
        type="text"
        placeholder="Type anything here before floating..."
      />
      <button type="button" @click="count++">Increment (+1)</button>
      <button
        v-if="floatingGroup"
        type="button"
        @click="controller.redockFloatingGroup(floatingGroup.id)"
      >
        Re-Dock to Grid (redockFloatingGroup)
      </button>
      <button
        v-else
        type="button"
        @click="
          controller.floatView(viewId, {
            left: 60,
            top: 48,
            width: 360,
            height: 250,
          })
        "
      >
        Float This Tab (floatView)
      </button>
    </div>
  </div>
</template>
