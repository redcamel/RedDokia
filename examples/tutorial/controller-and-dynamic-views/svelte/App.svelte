<script lang="ts">
  /**
   * [EN] Combines an external `<header>` toolbar (`bind:this`) with runtime parameterized tab spawning (`openView` + `templateId`) in Svelte 5.
   * [KO] Svelte 5에서 외부 `<header>` 툴바(`bind:this`) 제어와 런타임 동적 파라미터 탭 생성(`openView` + `templateId`)을 함께 시연합니다.
   */
  import { RedDokia, type RedDokiaSvelteComponentInstance } from 'reddokia/svelte';
  import { focusLayoutSchema, layoutSchema } from '../layoutSchema';
  import { viewsSchema } from './viewsSchema';

  let dock: RedDokiaSvelteComponentInstance | undefined = $state();
  let extSeq = $state(2);

  function spawnFromToolbar() {
    const n = extSeq;
    extSeq = n + 1;
    dock?.openView(`entity-ext-${n}`, {
      templateId: 'entity-template',
      targetGroupId: 'contents',
      title: `Entity Detail #${n} (Toolbar)`,
      params: { entityName: `TurretUnit_${n}`, hp: 100 + n * 50 },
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
    <button type="button" onclick={() => dock?.toggleMaximizeGroup()}>
      Zen Maximize
    </button>
    <button type="button" onclick={spawnFromToolbar}>
      + Spawn Tab from Toolbar
    </button>
    <button
      type="button"
      style="cursor: grab"
      onpointerdown={(e) => {
        const n = extSeq;
        extSeq = n + 1;
        dock?.startExternalDrag(e, {
          viewId: `entity-drag-${n}`,
          templateId: 'entity-template',
          title: `Dragged Widget #${n}`,
          params: { entityName: `DropUnit_${n}`, hp: 200 + n * 25 },
        });
      }}
    >
      ⋮⋮ Drag Widget to Dock
    </button>
    <div
      draggable="true"
      style="
        cursor: grab;
        padding: 4px 10px;
        border-radius: 6px;
        border: 1px dashed var(--rd-accent);
        font-size: 12px;
        user-select: none;
      "
      ondragstart={(e) => e.dataTransfer?.setData('text/plain', 'Asset_Scene.glb')}
    >
      📄 Drop File / Asset
    </div>
    <button type="button" onclick={() => dock?.toggleSidePanel('left')}>
      Toggle Left
    </button>
    <button type="button" onclick={() => dock?.setLayout(focusLayoutSchema)}>
      Focus Layout
    </button>
    <button type="button" onclick={() => dock?.resetLayout()}>
      Reset
    </button>
  </header>

  <div style="flex: 1; min-height: 0">
    <RedDokia
      bind:this={dock}
      views={viewsSchema}
      layout={layoutSchema}
      onExternalNativeDrop={({ files, dataTransfer }) => {
        const n = extSeq;
        extSeq = n + 1;
        if (files.length > 0) {
          return files.map((file, idx) => ({
            viewId: `native-file-${n}-${idx}`,
            templateId: 'entity-template',
            title: file.name,
            params: { entityName: file.name, hp: Math.max(1, Math.round(file.size / 1024)) },
          }));
        }
        const label = dataTransfer?.getData('text/plain') || `NativeAsset_${n}`;
        return {
          viewId: `native-asset-${n}`,
          templateId: 'entity-template',
          title: `${label} #${n}`,
          params: { entityName: label, hp: 500 },
        };
      }}
    />
  </div>
</div>
