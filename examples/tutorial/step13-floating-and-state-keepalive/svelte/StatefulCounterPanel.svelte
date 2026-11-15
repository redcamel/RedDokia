<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../panelStyles.css';

  let { viewId, groupId, layoutState, controller }: RedDokiaViewRenderProps = $props();
  let count = $state(1);
  let note = $state('Draft shader parameters...');

  let floatingGroup = $derived(
    (layoutState.floatingGroups ?? []).find(fg => fg.views.includes(viewId))
  );
</script>

<div class="rd-panel-root">
  <div class="rd-panel-title rd-panel-title--teal">
    Step 13 · Zero-Unmount &amp; Floating Tear-Off
  </div>
  <div class="rd-panel-mono-card">
    Counter: <strong>{count}</strong> · Host Group:
    <strong>{floatingGroup ? `${floatingGroup.id} (Floating)` : groupId}</strong>
  </div>
  <input
    type="text"
    bind:value={note}
    placeholder="Type anything here before floating..."
    style="padding: 8px 12px; border-radius: 8px; border: 1px solid var(--rd-border); background: var(--rd-panel-bg); color: var(--rd-text-main); font-size: 13px; outline: none;"
  />
  <div class="rd-panel-row">
    <button type="button" class="rd-panel-btn" onclick={() => (count += 1)}>
      Increment (+1)
    </button>
    {#if floatingGroup}
      <button
        type="button"
        class="rd-panel-btn rd-panel-btn--primary"
        onclick={() => controller.redockFloatingGroup(floatingGroup.id)}
      >
        Re-Dock to Grid (redockFloatingGroup)
      </button>
    {:else}
      <button
        type="button"
        class="rd-panel-btn rd-panel-btn--primary"
        onclick={() =>
          controller.floatView(viewId, {
            left: 60,
            top: 48,
            width: 360,
            height: 250,
          })}
      >
        Float This Tab (floatView)
      </button>
    {/if}
  </div>
  <div class="rd-panel-body">
    Tip: Hold <code class="rd-panel-inline-code">Alt</code> while dragging any tab to tear it off into a floating window!
  </div>
</div>
