<!--
  [EN] Uses `onReady(controller)` to spawn dynamic tabs (`openView` + `templateId`), update metadata, and switch layouts.
  [KO] `onReady(controller)`로 동적 탭 생성(`openView` + `templateId`), 메타데이터 갱신, 레이아웃 전환을 제어합니다.
-->
<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { controller, layoutState }: RedDokiaViewRenderProps = $props();
  let nextEntityIndex = $state(2);
  let runtimeCount = $derived(Object.keys(layoutState.runtimeViews ?? {}).length);

  function openOrFocusDragon() {
    controller.openView('entity-dragon', {
      templateId: 'entity-template',
      targetGroupId: 'contents',
      title: 'Dragon Boss',
      badge: 'BOSS',
      params: { entityName: 'DragonBoss', hp: 950 },
    });
  }

  function spawnCustomEntity() {
    const entityIndex = nextEntityIndex;
    nextEntityIndex = entityIndex + 1;
    controller.openView(`entity-custom-${entityIndex}`, {
      templateId: 'entity-template',
      targetGroupId: 'contents',
      title: `Entity Detail #${entityIndex}`,
      params: {
        entityName: `ScoutDrone_${entityIndex}`,
        hp: 80 + entityIndex * 25,
      },
    });
  }
</script>

<div style="padding: 20px">
  <h3>Spawner</h3>
  <ul>
    <li>
      Fixed ID: click <code>Dragon Boss</code> again to focus the existing tab
      instead of duplicating it
    </li>
    <li>
      Dynamic clone: spawn unique views from <code>entity-template</code> with
      custom <code>params</code>
    </li>
    <li>
      Active runtime views: <strong>{runtimeCount}</strong>
    </li>
  </ul>
  <div style="display: flex; gap: 8px; flex-wrap: wrap">
    <button
      type="button"
      onclick={() => controller.openView('entity-template', { targetGroupId: 'contents' })}
    >
      Open / Focus PlayerRig
    </button>
    <button type="button" onclick={openOrFocusDragon}>
      Open / Focus Dragon Boss
    </button>
    <button type="button" onclick={spawnCustomEntity}>+ Spawn Entity Tab</button>
    <button
      type="button"
      onclick={() => controller.toggleMaximizeGroup('contents')}
    >
      Maximize Contents
    </button>
  </div>
</div>
