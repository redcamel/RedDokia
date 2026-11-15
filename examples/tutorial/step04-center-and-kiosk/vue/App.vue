<script setup lang="ts">
/**
 * [EN] Mounts a workspace combining `#empty-center` with a headerless locked kiosk pane (`showHeader: false`, `locked: true`) in Vue 3.
 * [KO] Vue 3 환경에서 `#empty-center` 빈 화면 커스터마이징과 헤더리스 잠금 영역(`showHeader: false`, `locked: true`)을 시연합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step04LayoutSchema } from '../layoutSchema';
import { step04ViewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokia
    :views="step04ViewsSchema"
    :layout="step04LayoutSchema"
  >
    <template #empty-center="{ controller }">
      <div style="padding: 24px; text-align: center">
        <h3>Center Stage Stays Open</h3>
        <p>
          Unlike sidebars, <code>center</code> remains open when all document
          tabs are closed and renders <code>#empty-center</code>.
        </p>
        <div style="display: flex; gap: 8px; justify-content: center">
          <button
            type="button"
            @click="controller.openView('main-doc', 'center')"
          >
            Reopen MainScene.tsx
          </button>
          <button type="button" @click="controller.resetLayout()">
            Reset Layout
          </button>
        </div>
      </div>
    </template>
  </RedDokia>
</template>
