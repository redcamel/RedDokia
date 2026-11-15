<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../panelStyles.css';

  let { controller, layoutState }: RedDokiaViewRenderProps = $props();
  let seq = $state(2);
  let runtimeCount = $derived(Object.keys(layoutState.runtimeViews ?? {}).length);

  function spawnDragon() {
    controller.openView('entity-dragon', {
      templateId: 'entity-template',
      targetGroupId: 'center',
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
      targetGroupId: 'center',
      title: `Entity #${n}`,
      renamable: true,
      params: { entityName: `ScoutDrone_${n}`, hp: 80 + n * 25 },
    });
  }
</script>

<div class="rd-panel-root">
  <div class="rd-panel-title rd-panel-title--teal">
    Step 12 · Controller &amp; Dynamic Views
  </div>
  <div class="rd-panel-body">
    Clone <code class="rd-panel-inline-code">entity-template</code> with custom
    <code class="rd-panel-inline-code">params</code> or drive group focus:
  </div>
  <button
    type="button"
    class="rd-panel-btn rd-panel-btn--primary"
    onclick={spawnDragon}
  >
    + Open "Dragon Boss" (HP 950)
  </button>
  <button type="button" class="rd-panel-btn" onclick={spawnCustomEntity}>
    + Spawn Entity #{seq} (params)
  </button>
  <div class="rd-panel-row">
    <button
      type="button"
      class="rd-panel-btn"
      onclick={() => controller.focusAdjacentGroup('right')}
    >
      Focus Right →
    </button>
    <button
      type="button"
      class="rd-panel-btn"
      onclick={() => controller.toggleMaximizeGroup('center')}
    >
      Maximize Center
    </button>
  </div>
  <div class="rd-panel-mono-card">
    runtimeViews: <strong>{runtimeCount}</strong>
  </div>
</div>
