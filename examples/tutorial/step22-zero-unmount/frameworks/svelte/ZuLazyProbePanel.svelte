<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  let _props: RedDokiaViewRenderProps = $props();
  const mountedAt = new Date().toLocaleTimeString();
</script>

<div class="rd-panel-root">
  <strong class="rd-panel-subheading">Lazy Probe (eagerMount: false)</strong>
  <div class="rd-panel-mono-card">First mounted when tab first activated: {mountedAt}</div>
</div>
