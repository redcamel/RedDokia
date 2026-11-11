<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  let { groupId }: RedDokiaViewRenderProps = $props();
</script>

<div class="rd-panel-root">
  <strong class="rd-panel-subheading">Drop Target ({groupId})</strong>
  <div class="rd-panel-body">
    Drag <code class="rd-panel-inline-code">Keep-Alive State</code> here or float it — timer, input value, and DOM node stay mounted with <code class="rd-panel-inline-code">DOM Unmount = 0</code>.
  </div>
</div>
