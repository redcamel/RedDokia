<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives `controller` via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 제어 API(`controller`)를 주입받습니다
  let { controller }: RedDokiaViewRenderProps = $props();
</script>

<div class="rd-panel-root">
  <strong class="rd-panel-subheading">2D Corner Sash &amp; Equalize</strong>
  <!--
    [EN] Equalize the vertical split in 'rsz-right-col' to 50:50
    [KO] 'rsz-right-col' 수직 분할 영역의 비율을 50:50으로 균등 배분
  -->
  <button
    type="button"
    class="rd-panel-btn"
    style="font-family: var(--rd-font-mono); text-align: left"
    onclick={() => controller.equalizeSplit('rsz-right-col')}
  >
    equalizeSplit('rsz-right-col')
  </button>
</div>
