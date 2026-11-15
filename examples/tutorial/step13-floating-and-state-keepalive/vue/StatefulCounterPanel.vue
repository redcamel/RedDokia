<script setup lang="ts">
import { computed, ref } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

const props = defineProps<RedDokiaViewRenderProps>();
const count = ref(1);
const note = ref('Draft shader parameters...');

const floatingGroup = computed(() =>
  (props.layoutState.floatingGroups ?? []).find(fg =>
    fg.views.includes(props.viewId)
  )
);
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-title rd-panel-title--teal">
      Step 13 · Zero-Unmount &amp; Floating Tear-Off
    </div>
    <div class="rd-panel-mono-card">
      Counter: <strong>{{ count }}</strong> · Host Group:
      <strong>{{ floatingGroup ? `${floatingGroup.id} (Floating)` : groupId }}</strong>
    </div>
    <input
      v-model="note"
      type="text"
      placeholder="Type anything here before floating..."
      style="
        padding: 8px 12px;
        border-radius: 8px;
        border: 1px solid var(--rd-border);
        background: var(--rd-panel-bg);
        color: var(--rd-text-main);
        font-size: 13px;
        outline: none;
      "
    />
    <div class="rd-panel-row">
      <button type="button" class="rd-panel-btn" @click="count++">
        Increment (+1)
      </button>
      <button
        v-if="floatingGroup"
        type="button"
        class="rd-panel-btn rd-panel-btn--primary"
        @click="controller.redockFloatingGroup(floatingGroup.id)"
      >
        Re-Dock to Grid (redockFloatingGroup)
      </button>
      <button
        v-else
        type="button"
        class="rd-panel-btn rd-panel-btn--primary"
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
    <div class="rd-panel-body">
      Tip: Hold <code class="rd-panel-inline-code">Alt</code> while dragging any tab to tear it off into a floating window!
    </div>
  </div>
</template>
