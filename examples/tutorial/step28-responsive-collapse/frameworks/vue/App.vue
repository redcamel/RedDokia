<script setup lang="ts">
/**
 * [EN] Mounts the Step 28 Responsive Auto-Collapse workspace with a viewport width simulator bar in Vue 3.
 * [KO] Vue 3 환경에서 뷰포트 가로 폭 시뮬레이터 바와 함께 `responsiveCollapse` 반응형 자동 접힘 워크스페이스를 렌더링합니다.
 */
import { ref } from 'vue';
import { RedDokia } from 'reddokia/vue';
import { step28LayoutSchema } from '../../layoutSchema';
import { step28ViewsSchema } from './viewsSchema';

const simWidth = ref<number | null>(null);
</script>

<template>
  <div
    style="
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      background: var(--rd-shell-bg);
    "
  >
    <!--
      [EN] Viewport Width Simulator Bar (<920px hides Right, <680px hides Left+Right)
      [KO] 반응형 자동 접힘 임계값(<920px 우측 접힘, <680px 좌+우 접힘) 테스트용 시뮬레이터 바
    -->
    <div
      style="
        min-height: 40px;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 6px 14px;
        background: var(--rd-group-header-bg);
        border-bottom: 1px solid var(--rd-border);
        color: var(--rd-text-main);
        font-size: 13px;
        flex-wrap: wrap;
      "
    >
      <button
        type="button"
        :style="{
          minHeight: '30px',
          padding: '5px 12px',
          borderRadius: '8px',
          border: simWidth === null ? '1px solid var(--rd-accent)' : '1px solid var(--rd-border)',
          background: simWidth === null ? 'var(--rd-accent)' : 'var(--rd-panel-bg)',
          color: simWidth === null ? '#fff' : 'var(--rd-text-main)',
          cursor: 'pointer',
          fontWeight: 600,
        }"
        @click="simWidth = null"
      >
        Full 100%
      </button>
      <button
        type="button"
        :style="{
          minHeight: '30px',
          padding: '5px 12px',
          borderRadius: '8px',
          border: simWidth === 840 ? '1px solid var(--rd-accent)' : '1px solid var(--rd-border)',
          background: simWidth === 840 ? 'var(--rd-accent)' : 'var(--rd-panel-bg)',
          color: simWidth === 840 ? '#fff' : 'var(--rd-text-main)',
          cursor: 'pointer',
          fontWeight: 600,
        }"
        @click="simWidth = 840"
      >
        840px (&lt;920 Hide Right)
      </button>
      <button
        type="button"
        :style="{
          minHeight: '30px',
          padding: '5px 12px',
          borderRadius: '8px',
          border: simWidth === 620 ? '1px solid var(--rd-accent)' : '1px solid var(--rd-border)',
          background: simWidth === 620 ? 'var(--rd-accent)' : 'var(--rd-panel-bg)',
          color: simWidth === 620 ? '#fff' : 'var(--rd-text-main)',
          cursor: 'pointer',
          fontWeight: 600,
        }"
        @click="simWidth = 620"
      >
        620px (&lt;680 Hide Left+Right)
      </button>
      <input
        type="range"
        min="520"
        max="1200"
        :value="simWidth ?? 1040"
        style="width: 140px; cursor: pointer; accent-color: var(--rd-accent-teal)"
        @input="simWidth = Number(($event.target as HTMLInputElement).value)"
      />
      <span
        style="
          padding: 4px 10px;
          border-radius: 6px;
          background: var(--rd-panel-bg);
          border: 1px solid var(--rd-border);
          font-family: var(--rd-font-mono);
          font-size: 12.5px;
          font-weight: 600;
        "
      >
        {{ simWidth === null ? '100%' : `${simWidth}px` }}
      </span>
    </div>

    <div
      style="
        flex: 1;
        min-height: 0;
        overflow: auto;
        display: flex;
        justify-content: center;
      "
    >
      <div
        :style="{
          width: simWidth === null ? '100%' : `${simWidth}px`,
          maxWidth: '100%',
          height: '100%',
          display: 'flex',
        }"
      >
        <RedDokia
          :views="step28ViewsSchema"
          :defaultLayout="step28LayoutSchema"
          :responsiveCollapse="true"
          :showTopBar="false"
          :showStatusBar="false"
        />
      </div>
    </div>
  </div>
</template>
