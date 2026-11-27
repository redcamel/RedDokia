<!--
  [EN] Detaches tabs into floating windows (`floatView` / `Alt+Drag`) without unmounting live component state.
  [KO] `floatView` 또는 `Alt+드래그`로 탭을 플로팅 창으로 분리해도 컴포넌트 내부 상태가 유지(Zero-Unmount)됩니다.
-->
<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { controller, layoutState }: RedDokiaViewRenderProps = $props();
  let floatingGroups = $derived(layoutState.floatingGroups ?? []);
</script>

<div style="padding: 20px">
  <h3>Floating Control</h3>
  <div style="display: flex; gap: 8px; flex-wrap: wrap">
    <button
      type="button"
      onclick={() =>
        controller.floatView('stateful-counter', {
          left: 60,
          top: 48,
          width: 360,
          height: 250,
        })}
    >
      floatView('stateful-counter')
    </button>
    <button
      type="button"
      onclick={() =>
        controller.floatGroup('rightTopEdgeBar', {
          left: 110,
          top: 80,
          width: 320,
          height: 220,
        })}
    >
      floatGroup('rightTopEdgeBar')
    </button>
  </div>

  <ul>
    {#if floatingGroups.length > 0}
      {#each floatingGroups as fg (fg.id)}
        <li>
          <strong>{fg.id}</strong> · [{fg.views.join(', ')}]
          <button
            type="button"
            onclick={() => controller.redockFloatingGroup(fg.id)}
          >
            Redock
          </button>
        </li>
      {/each}
    {:else}
      <li>
        No active floating windows — click a button above or
        <code>Alt + Drag</code> a tab
      </li>
    {/if}
  </ul>
</div>
