<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../panelStyles.css';

  let _props: RedDokiaViewRenderProps = $props();
  let count = $state(1);
</script>

<div class="rd-panel-root">
  <strong class="rd-panel-subheading">Monitor A · Stateful Counter</strong>
  <div class="rd-panel-mono-card">
    Live Counter: <strong>{count}</strong>
  </div>
  <button type="button" class="rd-panel-btn" onclick={() => (count += 1)}>
    Increment (+1) — Preserved Across OS Window
  </button>
</div>
