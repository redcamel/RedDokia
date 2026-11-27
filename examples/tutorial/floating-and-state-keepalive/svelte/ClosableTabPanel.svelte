<!--
  [EN] Center panel: tests floating a standard closable tab where tab & window close (×) buttons stay available.
  [KO] 중앙 패널: 닫기 가능한 일반 탭의 플로팅(탭·창 × 버튼 표시)을 테스트합니다.
-->
<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { viewId, groupId, isFloating, isPopout, controller }: RedDokiaViewRenderProps =
    $props();
</script>

<div style="padding: 20px">
  <h3>2. Closable Tab</h3>
  <ul>
    <li>
      Default <code>closable: true</code> — shows tab &amp; window close (×) buttons when floated
    </li>
    <li>
      <code>isFloating</code>: <strong>{Boolean(isFloating)}</strong> ·
      <code>isPopout</code>: <strong>{Boolean(isPopout)}</strong>
    </li>
    <li>
      Hold <code>Alt + Drag</code> on any tab or click below to float
    </li>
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
        Float Closable Tab
      </button>
    {/if}
  {/if}
</div>
