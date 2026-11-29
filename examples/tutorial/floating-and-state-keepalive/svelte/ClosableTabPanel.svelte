<!--
  [EN] Center panel: tests floating a standard closable tab (`dirty: true`) and Zero-Unmount counter state preservation.
  [KO] 중앙 패널: 닫기 가능한 일반 탭(`dirty: true`)의 플로팅·팝아웃 동작과 카운터 상태 보존을 테스트합니다.
-->
<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { viewId, groupId, isFloating, isPopout, controller }: RedDokiaViewRenderProps =
    $props();

  let count = $state(0);
  const mode = $derived(
    isPopout ? 'pop-out' : isFloating ? 'floating' : 'docked'
  );
</script>

<div style="padding: 18px; line-height: 1.65">
  <h3 style="margin: 0 0 8px">Closable Tab</h3>
  <p style="margin: 0 0 12px; opacity: 0.85">
    Configured with default <code>closable: true</code>,
    <code>dirty: true</code>, and <code>eagerMount: true</code> (currently
    <code>{mode}</code>). Tab and window close (×) buttons stay available when
    floated.
  </p>
  <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px">
    <button type="button" onclick={() => (count += 1)}>
      Counter: {count} (+1)
    </button>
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
  <p style="margin: 0; font-size: 14px; opacity: 0.65">
    Increment the counter, then hold <code>Alt + Drag</code> on the tab to float
    or right-click → <code>Pop-out</code> (<code>popoutFavicon</code>) to verify
    Zero-Unmount state preservation.
  </p>
</div>
