<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives live `height` via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 실시간 높이(`height`)를 주입받습니다
  let { height }: RedDokiaViewRenderProps = $props();
</script>

<div class="rd-panel-root">
  <strong class="rd-panel-subheading">Bottom Console</strong>
  <div class="rd-panel-mono-card">
    Auto-hides height &lt; 480px ({Math.round(height)}px)
  </div>
</div>
