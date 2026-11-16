<script setup lang="ts">
/**
 * [EN] Mounts a workspace combining `#empty-contents` with a headerless locked kiosk pane (`showHeader: false`, `locked: true`) in Vue 3.
 * [KO] Vue 3 환경에서 `#empty-contents` 빈 화면 커스터마이징과 헤더리스 잠금 영역(`showHeader: false`, `locked: true`)을 시연합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokia
    :views="viewsSchema"
    :layout="layoutSchema"
  >
    <template #empty-contents>
      <div style="padding: 24px; text-align: center">
        <h3>Contents Stage Stays Open</h3>
        <p>
          Unlike sidebars, <code>contents</code> remains open when all document
          tabs are closed and renders <code>#empty-contents</code>.
        </p>
      </div>
    </template>
  </RedDokia>
</template>
