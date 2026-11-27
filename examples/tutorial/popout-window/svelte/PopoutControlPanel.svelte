<!--
  [EN] Detaches tabs/groups into native OS browser windows (`popoutView`, `popoutGroup`) and re-docks via `redockPopoutView`.
  [KO] `popoutView` / `popoutGroup`으로 별도 브라우저 창에 분리하고 `redockPopoutView`로 메인 그리드에 복귀시킵니다.
-->
<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { controller, layoutState }: RedDokiaViewRenderProps = $props();
  let popoutIds = $derived(
    layoutState ? controller.getPopoutViewIds() : []
  );
</script>

<div style="padding: 20px">
  <h3>Popout Control</h3>
  <ul>
    <li>
      Detach tabs or groups into native OS browser windows via
      <code>window.open</code> while preserving component state
    </li>
    <li>
      Popped-out views:
      <strong>[{popoutIds.length > 0 ? popoutIds.join(', ') : 'none'}]</strong>
    </li>
  </ul>
  <div style="display: flex; gap: 8px; flex-wrap: wrap">
    <button
      type="button"
      onclick={() => controller.popoutView('monitor-a', { width: 540, height: 380 })}
    >
      popoutView('monitor-a', &#123; width: 540, height: 380 &#125;)
    </button>
    <button
      type="button"
      onclick={() => controller.popoutGroup('rightTopEdgeBar', { width: 620, height: 420 })}
    >
      popoutGroup('rightTopEdgeBar', &#123; width: 620, height: 420 &#125;)
    </button>
    <button
      type="button"
      onclick={() => controller.redockPopoutView('monitor-a')}
    >
      redockPopoutView('monitor-a')
    </button>
  </div>
</div>
