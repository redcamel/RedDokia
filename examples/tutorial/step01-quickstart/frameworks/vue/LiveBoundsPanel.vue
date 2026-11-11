<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Displays real-time viewport bounds (`width`, `height`) and docking host (`viewId`, `groupId`)
// [KO] 패널의 실시간 뷰포트 크기(`width`, `height`)와 현재 소속된 도킹 그룹(`viewId`, `groupId`)을 주입받습니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root rd-panel-root--between">
    <div class="rd-panel-col">
      <div>
        <span class="rd-panel-badge rd-panel-badge--accent">LIVE GEOMETRY</span>
      </div>
      <div class="rd-panel-card">
        <div class="rd-panel-viewport-label">Viewport Bounds</div>
        <div class="rd-panel-hero">{{ Math.round(width) }} × {{ Math.round(height) }}px</div>
        <!--
          [EN] Shows 'floating' when detached from the grid
          [KO] 플로팅 창 분리 시 groupId는 'floating'으로 표시
        -->
        <div class="rd-panel-mono-meta rd-panel-mono-meta--offset">
          view: {{ viewId }} · group: {{ groupId ?? 'floating' }}
        </div>
      </div>
    </div>
    <div>
      <!--
        [EN] Restore layout to `defaultLayout` schema
        [KO] 레이아웃을 초기 `defaultLayout` 상태로 복원
      -->
      <button type="button" class="rd-panel-btn" @click="controller.resetLayout()">
        Reset Layout
      </button>
    </div>
  </div>
</template>
