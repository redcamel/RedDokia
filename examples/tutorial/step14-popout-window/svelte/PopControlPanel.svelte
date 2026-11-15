<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../panelStyles.css';

  let { controller, layoutState }: RedDokiaViewRenderProps = $props();
  let popoutIds = $derived(
    layoutState ? controller.getPopoutViewIds() : []
  );
</script>

<div class="rd-panel-root">
  <div class="rd-panel-title rd-panel-title--teal">
    Step 14 · Multi-Monitor Popout Window
  </div>
  <div class="rd-panel-body">
    Detach tabs or groups into native OS browser windows via
    <code class="rd-panel-inline-code">window.open</code> while preserving component state:
  </div>
  <button
    type="button"
    class="rd-panel-btn rd-panel-btn--primary"
    onclick={() => controller.popoutView('monitor-a', { width: 540, height: 380 })}
  >
    popoutView('monitor-a', &#123; width: 540, height: 380 &#125;)
  </button>
  <button
    type="button"
    class="rd-panel-btn"
    onclick={() => controller.popoutGroup('right', { width: 620, height: 420 })}
  >
    popoutGroup('right', &#123; width: 620, height: 420 &#125;)
  </button>
  <button
    type="button"
    class="rd-panel-btn"
    onclick={() => controller.dockBackPopoutView('monitor-a')}
  >
    dockBackPopoutView('monitor-a')
  </button>
  <div class="rd-panel-mono-card">
    Popped-out views: [{popoutIds.length > 0 ? popoutIds.join(', ') : 'none'}]
  </div>
</div>
