<!--
  [EN] Left panel: tests floating a non-closable tab (`closable: false`) and Zero-Unmount counter state preservation.
  [KO] 좌측 패널: 닫기 불가 탭(`closable: false`)의 플로팅·팝아웃 동작과 카운터 상태 보존을 테스트합니다.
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
  <h3 style="margin: 0 0 8px">Non-Closable Tab</h3>
  <p style="margin: 0 0 12px; opacity: 0.85">
    Configured with <code>closable: false</code> and
    <code>eagerMount: true</code> (currently <code>{mode}</code>). Close (×)
    buttons stay hidden even when floated or popped out.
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
          Float Non-Closable Tab
        </button>
      {/if}
    {/if}
  </div>
  <p style="margin: 0; font-size: 14px; opacity: 0.65">
    Increment the counter, then float with <code>Alt + Drag</code> or
    right-click the tab → <code>Pop-out</code> (<code>popoutFavicon</code>) and
    re-dock — the counter stays intact.
  </p>
</div>
