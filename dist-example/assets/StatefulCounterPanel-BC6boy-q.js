var e=`<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { viewId, groupId, layoutState, controller }: RedDokiaViewRenderProps = $props();
  let count = $state(1);
  let note = $state('Draft shader parameters...');

  let floatingGroup = $derived(
    (layoutState.floatingGroups ?? []).find((group) => group.views.includes(viewId))
  );
<\/script>

<div style="padding: 20px">
  <h3>Stateful Counter</h3>
  <ul>
    <li>
      Counter: <strong>{count}</strong>
    </li>
    <li>
      Host group:
      <strong>{floatingGroup ? \`\${floatingGroup.id} (Floating)\` : groupId}</strong>
    </li>
    <li>
      Hold <code>Alt</code> while dragging any tab to tear it off into a
      floating window
    </li>
  </ul>
  <div style="display: flex; gap: 8px; flex-wrap: wrap">
    <input
      type="text"
      bind:value={note}
      placeholder="Type anything here before floating..."
    />
    <button type="button" onclick={() => (count += 1)}>
      Increment (+1)
    </button>
    {#if floatingGroup}
      <button
        type="button"
        onclick={() => controller.redockFloatingGroup(floatingGroup.id)}
      >
        Re-Dock to Grid (redockFloatingGroup)
      </button>
    {:else}
      <button
        type="button"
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
</div>
`;export{e as default};