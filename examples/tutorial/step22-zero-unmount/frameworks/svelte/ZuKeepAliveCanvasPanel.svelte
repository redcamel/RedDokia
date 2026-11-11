<script lang="ts">
  import { onMount } from 'svelte';
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives `groupId` and `controller` props via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 `groupId`와 `controller`를 주입받습니다
  let { groupId, controller }: RedDokiaViewRenderProps = $props();

  let mounts = $state(0);
  let unmounts = $state(0);
  let ticks = $state(0);
  let note = $state('WebGL Context #1');

  onMount(() => {
    mounts += 1;
    const id = window.setInterval(() => {
      ticks += 1;
    }, 1000);
    return () => {
      unmounts += 1;
      window.clearInterval(id);
    };
  });
</script>

<div class="rd-panel-root">
  <div class="rd-panel-title rd-panel-title--teal">Step 22 · Zero-Unmount Keep-Alive</div>
  <!--
    [EN] `DOM Unmount` stays at `0` even when docking to another group or floating
    [KO] 다른 그룹으로 도킹하거나 플로팅 창으로 분리해도 `DOM Unmount` 횟수는 `0`으로 유지됨
  -->
  <div class="rd-panel-mono-card">
    Mounts: <strong>{mounts}</strong> · DOM Unmount: <strong>{unmounts}</strong> · Timer: <strong>{ticks}s</strong> · Host: <strong>{groupId ?? 'floating'}</strong>
  </div>
  <input bind:value={note} class="rd-panel-input" />
  <div class="rd-panel-row">
    <button type="button" class="rd-panel-btn" onclick={() => (ticks += 10)}>+10 Ticks</button>
    <button
      type="button"
      class="rd-panel-btn"
      onclick={() => controller.dockViewToGroup('zu-keepalive-canvas', 'zu-right-group', 'center')}
    >
      Move Right
    </button>
    <button
      type="button"
      class="rd-panel-btn"
      onclick={() => controller.floatView('zu-keepalive-canvas', { width: 340, height: 240 })}
    >
      Float Tab
    </button>
  </div>
</div>
