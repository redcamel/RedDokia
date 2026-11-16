<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { controller, layoutState }: RedDokiaViewRenderProps = $props();
  let seq = $state(2);
  let runtimeCount = $derived(Object.keys(layoutState.runtimeViews ?? {}).length);

  function spawnDragon() {
    controller.openView('entity-dragon', {
      templateId: 'entity-template',
      targetGroupId: 'contents',
      title: 'Dragon Boss',
      badge: 'BOSS',
      renamable: true,
      params: { entityName: 'DragonBoss', hp: 950 },
    });
  }

  function spawnCustomEntity() {
    const n = seq;
    seq = n + 1;
    controller.openView(`entity-custom-${n}`, {
      templateId: 'entity-template',
      targetGroupId: 'contents',
      title: `Entity Detail #${n}`,
      renamable: true,
      params: { entityName: `ScoutDrone_${n}`, hp: 80 + n * 25 },
    });
  }
</script>

<div style="padding: 20px">
  <h3>Spawner</h3>
  <ul>
    <li>
      Clone <code>entity-template</code> with custom <code>params</code> via
      <code>openView()</code>
    </li>
    <li>
      Active runtime views: <strong>{runtimeCount}</strong>
    </li>
  </ul>
  <div style="display: flex; gap: 8px; flex-wrap: wrap">
    <button type="button" onclick={spawnDragon}>
      + Open "Dragon Boss" (HP 950)
    </button>
    <button type="button" onclick={spawnCustomEntity}>
      + Spawn Entity Detail #{seq} (params)
    </button>
    <button
      type="button"
      onclick={() => controller.focusAdjacentGroup('right')}
    >
      Focus Right →
    </button>
    <button
      type="button"
      onclick={() => controller.toggleMaximizeGroup('contents')}
    >
      Maximize Contents
    </button>
  </div>
</div>
