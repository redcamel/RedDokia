<!--
  [EN] Left panel: tests floating a non-closable tab (`closable: false`) while preserving live input state (Zero-Unmount).
  [KO] 좌측 패널: 닫기 불가 탭(`closable: false`)의 플로팅(× 버튼 숨김)과 입력 상태 보존(Zero-Unmount)을 테스트합니다.
-->
<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { viewId, layoutState, controller }: RedDokiaViewRenderProps = $props();
  let note = $state('State survives floating...');
  let floatingGroup = $derived(
    (layoutState.floatingGroups ?? []).find((group) =>
      group.views.includes(viewId)
    )
  );
</script>

<div style="padding: 20px">
  <h3>1. Non-Closable Tab</h3>
  <ul>
    <li>
      <code>closable: false</code> — close (×) button stays hidden even when floated
    </li>
    <li>Edit the text below and float/redock to verify state keep-alive</li>
  </ul>
  <div style="display: flex; gap: 8px; flex-wrap: wrap">
    <input
      type="text"
      bind:value={note}
      placeholder="Type before floating..."
    />
    {#if floatingGroup}
      <button
        type="button"
        onclick={() => controller.redockFloatingGroup(floatingGroup.id)}
      >
        Re-Dock to Grid
      </button>
    {:else}
      <button type="button" onclick={() => controller.floatView(viewId)}>
        Float Non-Closable Tab
      </button>
    {/if}
  </div>
</div>
