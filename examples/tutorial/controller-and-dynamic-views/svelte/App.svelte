<script lang="ts">
  /**
   * [EN] Controls RedDokia from an external `<header>` toolbar (`bind:this`) and spawns parameterized dynamic tabs (`openView` + `templateId`) in Svelte 5.
   * [KO] Svelte 5에서 외부 `<header>` 툴바(`bind:this`)로 RedDokia를 제어하고 런타임 동적 파라미터 탭(`openView` + `templateId`)을 생성합니다.
   */
  import { RedDokia, type RedDokiaSvelteComponentInstance } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import { viewsSchema } from './viewsSchema';

  let dock: RedDokiaSvelteComponentInstance | undefined = $state();
  let nextTabIndex = $state(2);

  // [EN] Spawn a new tab from outside RedDokia using the shared `entity-template`
  // [KO] RedDokia 바깥 툴바에서 공용 `entity-template`으로 새 파라미터 탭을 생성합니다.
  function spawnFromToolbar() {
    const tabIndex = nextTabIndex;
    nextTabIndex = tabIndex + 1;
    dock?.openView(`entity-ext-${tabIndex}`, {
      templateId: 'entity-template',
      targetGroupId: 'contents',
      title: `Entity Detail #${tabIndex}`,
      params: { entityName: `TurretUnit_${tabIndex}`, hp: 100 + tabIndex * 50 },
    });
  }
</script>

<div style="width: 100%; height: 100%; display: flex; flex-direction: column">
  <header
    style="
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      padding: 6px 10px;
      border-bottom: 1px solid var(--rd-border);
      background: var(--rd-group-header-bg);
    "
  >
    <button type="button" onclick={spawnFromToolbar}>
      + Spawn Tab
    </button>
    <button type="button" onclick={() => dock?.toggleEdgeBar('left')}>
      Toggle Sidebar
    </button>
    <button type="button" onclick={() => dock?.resetLayout()}>
      Reset
    </button>
  </header>

  <div style="flex: 1; min-height: 0">
    <RedDokia bind:this={dock} views={viewsSchema} layout={layoutSchema} />
  </div>
</div>
