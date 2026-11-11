<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives live `width` via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 실시간 폭(`width`)을 주입받습니다
  let { width }: RedDokiaViewRenderProps = $props();
</script>

<div class="rd-panel-root">
  <strong class="rd-panel-subheading">Right Inspector</strong>
  <div class="rd-panel-mono-card">
    Auto-hides &lt; 920px ({Math.round(width)}px)
  </div>
</div>
