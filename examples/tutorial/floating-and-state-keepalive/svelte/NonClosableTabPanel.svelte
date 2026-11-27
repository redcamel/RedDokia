<!--
  [EN] Left panel: tests floating a non-closable tab (`closable: false`) where close (×) buttons stay hidden.
  [KO] 좌측 패널: 닫기 불가 탭(`closable: false`)의 플로팅 시 닫기(×) 버튼이 숨겨지는 동작을 테스트합니다.
-->
<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { viewId, groupId, isFloating, isPopout, controller }: RedDokiaViewRenderProps =
    $props();
</script>

<div style="padding: 20px">
  <h3>1. Non-Closable Tab</h3>
  <ul>
    <li>
      <code>closable: false</code> — close (×) button stays hidden even when floated
    </li>
    <li>
      <code>isFloating</code>: <strong>{Boolean(isFloating)}</strong> ·
      <code>isPopout</code>: <strong>{Boolean(isPopout)}</strong>
    </li>
    <li>Drag the tab back into the grid or click Re-Dock below</li>
  </ul>
  {#if !isPopout}
    {#if isFloating && groupId}
      <button
        type="button"
        onclick={() => controller.redockFloatingGroup(groupId)}
      >
        Re-Dock to Grid
      </button>
    {:else}
      <button type="button" onclick={() => controller.floatView(viewId)}>
        Float Non-Closable Tab
      </button>
    {/if}
  {/if}
</div>
