<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../panelStyles.css';

  let { controller, layoutState }: RedDokiaViewRenderProps = $props();
  let floatingGroups = $derived(layoutState.floatingGroups ?? []);
</script>

<div class="rd-panel-root">
  <strong class="rd-panel-subheading">Floating Window Controls</strong>
  <div class="rd-panel-row">
    <button
      type="button"
      class="rd-panel-btn rd-panel-btn--primary"
      onclick={() =>
        controller.floatView('stateful-canvas', {
          left: 60,
          top: 48,
          width: 360,
          height: 250,
        })}
    >
      floatView('stateful-canvas')
    </button>
    <button
      type="button"
      class="rd-panel-btn"
      onclick={() =>
        controller.floatGroup('right', {
          left: 110,
          top: 80,
          width: 320,
          height: 220,
        })}
    >
      floatGroup('right')
    </button>
  </div>

  {#if floatingGroups.length > 0}
    {#each floatingGroups as fg (fg.id)}
      <div class="rd-panel-mono-card">
        <div>
          <strong>{fg.id}</strong> · [{fg.views.join(', ')}]
        </div>
        <div class="rd-panel-row" style="margin-top: 8px">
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
            onclick={() => controller.redockFloatingGroup(fg.id)}
          >
            Redock
          </button>
        </div>
      </div>
    {/each}
  {:else}
    <div class="rd-panel-body">
      No active floating windows. Click a button above or
      <code class="rd-panel-inline-code">Alt + Drag</code> a tab!
    </div>
  {/if}
</div>
