<script setup lang="ts">
/**
 * [EN] Mounts the Step 25 Auto-Persistence workspace in Vue 3 with a `storageVersion` (`v1`/`v2`) and `Remount` simulator bar.
 * [KO] `storageKey`, `storageVersion` 전환 및 `Remount` 시뮬레이터 바가 포함된 Step 25 자동 영속화 워크스페이스를 렌더링합니다.
 */
import { ref } from 'vue';
import { RedDokia } from 'reddokia/vue';
import { step25LayoutSchema } from '../../layoutSchema';
import { step25ViewsSchema } from './viewsSchema';

const schemaVer = ref<'v1' | 'v2'>('v1');
const mountSeq = ref(1);
</script>

<template>
  <div style="width: 100%; height: 100%; display: flex; flex-direction: column">
    <!--
      [EN] Simulator bar to test reload persistence (`Remount`) and version migration (`v1` vs `v2`)
      [KO] 새로고침 복원(`Remount`) 및 스키마 버전 마이그레이션(`v1` ↔ `v2`)을 테스트하는 시뮬레이터 바
    -->
    <div
      style="
        min-height: 40px;
        padding: 6px 14px;
        display: flex;
        align-items: center;
        gap: 10px;
        border-bottom: 1px solid var(--rd-border);
        font-family: var(--rd-font-mono);
        font-size: 13px;
      "
    >
      <strong>storageVersion:</strong>
      <button type="button" @click="schemaVer = 'v1'">v1</button>
      <button type="button" @click="schemaVer = 'v2'">v2 (Invalidate Cache)</button>
      <button type="button" @click="mountSeq += 1">Remount (#{{ mountSeq }})</button>
    </div>

    <div style="flex: 1; min-height: 0">
      <RedDokia
        :key="`${schemaVer}-${mountSeq}`"
        :views="step25ViewsSchema"
        :defaultLayout="step25LayoutSchema"
        storageKey="reddokia-tutorial-step25"
        :storageVersion="schemaVer"
        :showTopBar="false"
        :showStatusBar="false"
        :showEdgeBars="false"
      />
    </div>
  </div>
</template>
