<script setup lang="ts">
/**
 * [EN] Mounts the Async Close Guard (`onBeforeCloseView`) workspace with a custom confirmation modal in Vue 3.
 * [KO] Vue 3 환경에서 커스텀 비동기 확인 모달이 연결된 탭 닫기 보호(`onBeforeCloseView`) 워크스페이스를 렌더링합니다.
 */
import { ref } from 'vue';
import type { RedDokiaViewSchema } from 'reddokia';
import { RedDokia } from 'reddokia/vue';
import { step16LayoutSchema } from './layoutSchema';
import { step16ViewsSchema } from './viewsSchema';

interface PendingCloseRequest {
  viewId: string;
  title: string;
  resolve: (allow: boolean) => void;
}

const pending = ref<PendingCloseRequest | null>(null);

// [EN] Return a Promise<boolean> that resolves when the user clicks Cancel or Discard & Close
// [KO] 사용자가 모달에서 취소 또는 닫기 승인을 클릭할 때 resolve되는 Promise<boolean> 반환
async function handleBeforeClose(
  viewId: string,
  viewSpec?: RedDokiaViewSchema
) {
  if (!viewSpec?.dirty) return true;
  return new Promise<boolean>((resolve) => {
    pending.value = {
      viewId,
      title: viewSpec.title || viewId,
      resolve,
    };
  });
}

function resolveClose(allow: boolean) {
  pending.value?.resolve(allow);
  pending.value = null;
}
</script>

<template>
  <div style="width: 100%; height: 100%; position: relative; display: flex">
    <RedDokia
      :views="step16ViewsSchema"
      :defaultLayout="step16LayoutSchema"
      :showTopBar="false"
      :showStatusBar="false"
      :showEdgeBars="false"
      :onBeforeCloseView="handleBeforeClose"
    />

    <div
      v-if="pending"
      style="
        position: absolute;
        inset: 0;
        z-index: 999;
        background: var(--rd-backdrop-bg, rgba(10, 14, 24, 0.58));
        display: flex;
        align-items: center;
        justify-content: center;
      "
    >
      <div
        style="
          max-width: 400px;
          padding: 20px;
          border-radius: 10px;
          background: var(--rd-panel-bg);
          border: 1px solid var(--rd-border);
          color: var(--rd-text-main);
          display: flex;
          flex-direction: column;
          gap: 14px;
        "
      >
        <strong>Unsaved Changes in &ldquo;{{ pending.title }}&rdquo;</strong>
        <p style="margin: 0; color: var(--rd-text-muted); font-size: 14px">
          This tab has unsaved edits (<code>dirty: true</code>). Discard changes and close?
        </p>
        <div style="display: flex; justify-content: flex-end; gap: 10px">
          <button type="button" @click="resolveClose(false)">
            Cancel (Keep Open)
          </button>
          <button type="button" @click="resolveClose(true)">
            Discard &amp; Close
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
