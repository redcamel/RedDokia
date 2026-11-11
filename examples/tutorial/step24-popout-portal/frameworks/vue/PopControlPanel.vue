<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives `controller` and reactive layout state via Vue `<Teleport>` portal
// [KO] Vue `<Teleport>` 포털을 통해 제어 API(`controller`)와 레이아웃 상태를 주입받습니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-title rd-panel-title--teal">
      Step 24 · Multi-Monitor Popout Portal
    </div>
    <div class="rd-panel-body">
      Detach tabs into native OS browser windows via
      <code class="rd-panel-inline-code">window.open</code> Vue Portals without
      unmounting state.
    </div>
    <!--
      [EN] Pop out a single tab ('pop-monitor-a') into an OS browser window
      [KO] 단일 탭('pop-monitor-a')을 독립 OS 브라우저 창으로 팝아웃
    -->
    <button
      type="button"
      class="rd-panel-btn rd-panel-btn--primary"
      style="text-align: left"
      @click="controller.popoutView('pop-monitor-a', { width: 540, height: 380 })"
    >
      popoutView('pop-monitor-a', { width: 540, height: 380 })
    </button>
    <!--
      [EN] Pop out all tabs in 'pop-side-group' into a multi-tab OS window
      [KO] 'pop-side-group'의 모든 탭을 다중 탭 OS 창으로 팝아웃
    -->
    <button
      type="button"
      class="rd-panel-btn"
      style="text-align: left"
      @click="controller.popoutGroup('pop-side-group', { width: 620, height: 420 })"
    >
      popoutGroup('pop-side-group', { width: 620, height: 420 })
    </button>
    <!--
      [EN] Dock 'pop-monitor-a' back from the OS window into the main workspace
      [KO] 팝아웃된 'pop-monitor-a' 뷰를 메인 워크스페이스로 다시 도킹
    -->
    <button
      type="button"
      class="rd-panel-btn"
      style="text-align: left"
      @click="controller.dockBackPopoutView('pop-monitor-a')"
    >
      dockBackPopoutView('pop-monitor-a')
    </button>
    <div class="rd-panel-mono-card">
      Popped-out views: [{{
        controller.getPopoutViewIds().length > 0
          ? controller.getPopoutViewIds().join(', ')
          : 'none'
      }}]
    </div>
  </div>
</template>
