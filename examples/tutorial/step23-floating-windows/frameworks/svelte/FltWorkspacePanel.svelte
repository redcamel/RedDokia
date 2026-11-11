<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives `controller` and `layoutState` props via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 `controller`와 `layoutState`를 주입받습니다
  let { controller, layoutState }: RedDokiaViewRenderProps = $props();
  let floatingGroups = $derived(layoutState.floatingGroups ?? []);
</script>

<div class="rd-panel-root">
  <div class="rd-panel-title rd-panel-title--teal">Step 23 · Floating Windows</div>
  <div class="rd-panel-row">
    <!--
      [EN] Detach a single tab or an entire dock group into a floating window
      [KO] 단일 탭 또는 도킹 그룹 전체를 플로팅 윈도우로 분리
    -->
    <button
      type="button"
      class="rd-panel-btn rd-panel-btn--primary"
      onclick={() =>
        controller.floatView('flt-inspector-a', {
          left: 60,
          top: 50,
          width: 320,
          height: 220,
        })}
    >
      floatView('flt-inspector-a')
    </button>
    <button
      type="button"
      class="rd-panel-btn"
      onclick={() =>
        controller.floatGroup('flt-tool-dock', {
          left: 90,
          top: 70,
          width: 360,
          height: 240,
        })}
    >
      floatGroup('flt-tool-dock')
    </button>
  </div>

  {#if floatingGroups.length > 0}
    {#each floatingGroups as fg (fg.id)}
      <div
        style="padding: 14px 16px; border-radius: 10px; background: var(--rd-panel-bg); border: 1px solid var(--rd-border); display: flex; flex-direction: column; gap: 10px;"
      >
        <div
          style="font-size: 13px; line-height: 1.6; font-family: var(--rd-font-mono); font-variant-numeric: tabular-nums; color: var(--rd-text-main);"
        >
          {fg.id} · views: [{fg.views.join(', ')}] · {Math.round(fg.width)}×{Math.round(fg.height)} px
        </div>
        <div class="rd-panel-row">
          <button
            type="button"
            class="rd-panel-btn"
            onclick={() => controller.toggleFloatingCollapse(fg.id)}
          >
            {fg.collapsed ? 'Expand' : 'Roll-up'}
          </button>
          <button
            type="button"
            class="rd-panel-btn"
            onclick={() => controller.toggleFloatingMaximize(fg.id)}
          >
            {fg.maximized ? 'Restore' : 'Maximize'}
          </button>
          <button
            type="button"
            class="rd-panel-btn"
            onclick={() => controller.redockFloatingGroup(fg.id)}
          >
            Redock to Grid
          </button>
        </div>
      </div>
    {/each}
  {:else}
    <div class="rd-panel-body">
      No active floating windows. Click a button above or hold Alt while dragging a tab!
    </div>
  {/if}
</div>
