<!--
  [EN] Right EdgeBar panel: tests single tool-window EdgeBar floating and Zero-Unmount counter state preservation.
  [KO] 우측 에지바 패널: 단일 도구 창 에지바 플로팅·팝아웃 동작과 카운터 상태 보존을 테스트합니다.
-->
<script setup lang="ts">
import { computed, ref } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();
const count = ref(0);
const mode = computed(() =>
  props.isPopout ? 'pop-out' : props.isFloating ? 'floating' : 'docked'
);
</script>

<template>
  <div style="padding: 18px; line-height: 1.65">
    <h3 style="margin: 0 0 8px">{{ viewSchema?.title ?? viewId }}</h3>
    <p style="margin: 0 0 12px; opacity: 0.85">
      EdgeBar tool window (currently <code>{{ mode }}</code>) that floats with a
      flat header, no close (×) button, and docks back into its EdgeBar.
    </p>
    <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px">
      <button type="button" @click="count += 1">
        Counter: {{ count }} (+1)
      </button>
      <template v-if="!isPopout">
        <button
          v-if="isFloating && groupId"
          type="button"
          @click="controller.redockFloatingGroup(groupId)"
        >
          Dock Back to EdgeBar
        </button>
        <button v-else type="button" @click="controller.floatView(viewId)">
          Float EdgeBar Panel
        </button>
      </template>
    </div>
    <p style="margin: 0; font-size: 14px; opacity: 0.65">
      Increment the counter, then float with <code>Alt + Drag</code> or
      right-click the tab → <code>Pop-out</code> (<code>popoutFavicon</code>);
      EdgeBar panels return to their EdgeBar instead of main content groups.
    </p>
  </div>
</template>
