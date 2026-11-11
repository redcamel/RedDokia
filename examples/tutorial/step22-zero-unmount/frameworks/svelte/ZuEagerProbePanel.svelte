<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  let _props: RedDokiaViewRenderProps = $props();
  const mountedAt = new Date().toLocaleTimeString();
</script>

<div class="rd-panel-root">
  <strong class="rd-panel-subheading">Eager Probe (eagerMount: true)</strong>
  <div class="rd-panel-mono-card">Mounted immediately at boot in background: {mountedAt}</div>
</div>
