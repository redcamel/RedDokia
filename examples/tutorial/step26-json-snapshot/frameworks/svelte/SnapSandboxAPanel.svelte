<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives `controller` via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 제어 API(`controller`)를 주입받습니다
  let { controller }: RedDokiaViewRenderProps = $props();
</script>

<div class="rd-panel-root">
  <strong class="rd-panel-subheading">Sandbox A</strong>
  <!--
    [EN] Split 'snap-right' vertically to mutate the layout tree
    [KO] 레이아웃 트리를 변경하기 위해 'snap-right' 그룹을 수직 분할
  -->
  <button
    type="button"
    class="rd-panel-btn"
    style="align-self: flex-start"
    onclick={() => controller.splitGroup('snap-right', 'vertical')}
  >
    Split Vertical
  </button>
</div>
