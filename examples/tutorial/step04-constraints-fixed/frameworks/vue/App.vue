<script setup lang="ts">
/**
 * [EN] Mounts the constrained 3-column workspace (`minSize`, `maxSize`, `fixed`, `snap`) with a container width simulator bar in Vue 3.
 * [KO] Vue 3 환경에서 컨테이너 폭 시뮬레이터 바와 함께 크기 제약(`minSize`/`maxSize`), 고정 픽셀(`fixed`), 자동 스냅(`snap`) 워크스페이스를 렌더링합니다.
 */
import { ref } from 'vue';
import { RedDokia } from 'reddokia/vue';
import { step04LayoutSchema } from './layoutSchema';
import { step04ViewsSchema } from './viewsSchema';

const WIDTH_OPTIONS = ['100%', '860px', '720px'] as const;
const containerWidth = ref<(typeof WIDTH_OPTIONS)[number]>('100%');
</script>

<template>
  <div style="width: 100%; height: 100%; display: flex; flex-direction: column">
    <!--
      [EN] Container Width Simulator Bar to test `fixed: true` pixel preservation
      [KO] `fixed: true` 픽셀 폭 유지 동작을 확인하기 위한 컨테이너 폭 시뮬레이터 바
    -->
    <div
      style="
        min-height: 40px;
        padding: 6px 14px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 1px solid var(--rd-border);
        font-family: var(--rd-font-mono);
        font-size: 13px;
      "
    >
      <span>
        Container Width Simulator: <strong>{{ containerWidth }}</strong> (Left Fixed stays 220px)
      </span>
      <div style="display: flex; gap: 6px">
        <button
          v-for="w in WIDTH_OPTIONS"
          :key="w"
          type="button"
          :style="{
            padding: '4px 12px',
            borderRadius: '6px',
            border: '1px solid var(--rd-border)',
            background: containerWidth === w ? 'var(--rd-accent)' : 'var(--rd-panel-bg)',
            color: containerWidth === w ? '#fff' : 'var(--rd-text-main)',
            cursor: 'pointer',
          }"
          @click="containerWidth = w"
        >
          {{ w }}
        </button>
      </div>
    </div>

    <div
      :style="{
        flex: 1,
        minHeight: 0,
        width: containerWidth,
        maxWidth: '100%',
        margin: '0 auto',
      }"
    >
      <RedDokia
        :views="step04ViewsSchema"
        :defaultLayout="step04LayoutSchema"
        :showTopBar="false"
        :showStatusBar="false"
      />
    </div>
  </div>
</template>
