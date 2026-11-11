<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives live `width` and `controller` props via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 실시간 폭(`width`)과 제어 API(`controller`)를 주입받습니다
  let { width, controller }: RedDokiaViewRenderProps = $props();
</script>

<div class="rd-panel-root">
  <strong class="rd-panel-subheading">
    Sidebar ({Math.round(width)}px)
  </strong>
  <div class="rd-panel-body">
    Drag the sash or split panels, then click <strong>Remount</strong> above.
  </div>
  <!--
    [EN] Reset layout back to `defaultLayout` and clear persisted state
    [KO] 저장된 상태를 초기화하고 기본 레이아웃(`defaultLayout`)으로 복원
  -->
  <button
    type="button"
    class="rd-panel-btn"
    onclick={() => controller.resetLayout()}
  >
    resetLayout()
  </button>
</div>
