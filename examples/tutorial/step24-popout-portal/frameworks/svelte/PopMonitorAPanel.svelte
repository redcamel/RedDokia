<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives view render props via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 뷰 렌더 프로퍼티를 주입받습니다
  let _props: RedDokiaViewRenderProps = $props();

  // [EN] Local state preserved when moving into and out of a popout window
  // [KO] 팝아웃 창 분리 및 복귀 시에도 유지되는 로컬 카운터 상태
  let count = $state(1);
</script>

<div class="rd-panel-root">
  <strong class="rd-panel-subheading">Monitor A · Stateful Counter</strong>
  <div class="rd-panel-mono-card">
    Live Counter: <strong>{count}</strong>
  </div>
  <button
    type="button"
    class="rd-panel-btn"
    style="text-align: left"
    onclick={() => (count += 1)}
  >
    Increment (+1) — Preserved Across OS Window Portal
  </button>
</div>
