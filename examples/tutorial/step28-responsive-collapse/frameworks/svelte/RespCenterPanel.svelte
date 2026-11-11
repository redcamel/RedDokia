<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives live `width` and `height` props via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 실시간 크기(`width`, `height`)를 주입받습니다
  let { width, height }: RedDokiaViewRenderProps = $props();
</script>

<div class="rd-panel-root">
  <div class="rd-panel-title rd-panel-title--teal">
    Step 28 · Responsive Auto-Collapse
  </div>
  <div class="rd-panel-mono-card">
    Protected CenterStage:
    <strong>{Math.round(width)} × {Math.round(height)} px</strong>
  </div>
  <div class="rd-panel-body">
    Use the width simulator bar above: below <strong>920px</strong> the Right
    sidebar collapses first; below <strong>680px</strong> Left collapses too,
    with +32px hysteresis on expand!
  </div>
</div>
