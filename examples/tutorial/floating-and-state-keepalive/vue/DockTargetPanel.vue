<!--
  [EN] Detaches tabs into floating windows (`floatView` / `Alt+Drag`) without unmounting live component state.
  [KO] `floatView` 또는 `Alt+드래그`로 탭을 플로팅 창으로 분리해도 컴포넌트 내부 상태가 유지(Zero-Unmount)됩니다.
-->
<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 20px">
    <h3>Dock Target</h3>
    <ul>
      <li>
        Drag <code>Stateful Counter</code> here to verify zero-unmount across
        splits
      </li>
      <li>
        Or detach this right column into a floating window via
        <code>floatView()</code>
      </li>
    </ul>
    <button
      type="button"
      @click="
        controller.floatView('dock-target', {
          left: 140,
          top: 90,
          width: 300,
          height: 200,
        })
      "
    >
      Float "Dock Target"
    </button>
  </div>
</template>
