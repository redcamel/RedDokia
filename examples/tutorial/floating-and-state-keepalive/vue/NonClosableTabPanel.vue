<!--
  [EN] Left panel: tests floating a non-closable tab (`closable: false`) and Zero-Unmount counter state preservation.
  [KO] 좌측 패널: 닫기 불가 탭(`closable: false`)의 플로팅·팝아웃 동작과 카운터 상태 보존을 테스트합니다.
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
    <h3 style="margin: 0 0 8px">Non-Closable Tab</h3>
    <p style="margin: 0 0 12px; opacity: 0.85">
      Configured with <code>closable: false</code> and
      <code>eagerMount: true</code> (currently <code>{{ mode }}</code>). Close
      (×) buttons stay hidden even when floated or popped out.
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
          Re-Dock to Grid
        </button>
        <button v-else type="button" @click="controller.floatView(viewId)">
          Float Non-Closable Tab
        </button>
      </template>
    </div>
    <p style="margin: 0; font-size: 14px; opacity: 0.65">
      Increment the counter, then float with <code>Alt + Drag</code> or
      right-click the tab → <code>Pop-out</code> (<code>popoutFavicon</code>)
      and re-dock — the counter stays intact.
    </p>
  </div>
</template>
