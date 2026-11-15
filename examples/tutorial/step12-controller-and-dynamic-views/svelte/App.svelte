<script lang="ts">
  /**
   * [EN] Combines an external `<header>` toolbar (`bind:this`) with runtime parameterized tab spawning (`openView` + `templateId`) in Svelte 5.
   * [KO] Svelte 5에서 외부 `<header>` 툴바(`bind:this`) 제어와 런타임 동적 파라미터 탭 생성(`openView` + `templateId`)을 함께 시연합니다.
   */
  import { RedDokia, type RedDokiaSvelteComponentInstance } from 'reddokia/svelte';
  import { step12LayoutSchema } from '../layoutSchema';
  import { step12ViewsSchema } from './viewsSchema';

  let dock: RedDokiaSvelteComponentInstance | undefined = $state();
  let extSeq = $state(2);

  function spawnFromToolbar() {
    const n = extSeq;
    extSeq = n + 1;
    dock?.openView(`entity-ext-${n}`, {
      templateId: 'entity-template',
      targetGroupId: 'center',
      title: `Entity #${n} (Toolbar)`,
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
    <button type="button" class="rd-panel-btn" onclick={() => dock?.focusAdjacentGroup('left')}>
      ← Focus Left
    </button>
    <button type="button" class="rd-panel-btn" onclick={() => dock?.focusAdjacentGroup('right')}>
      Focus Right →
    </button>
    <button type="button" class="rd-panel-btn" onclick={() => dock?.splitActiveGroup('horizontal')}>
      Split Right
    </button>
    <button type="button" class="rd-panel-btn" onclick={() => dock?.moveActiveViewToAdjacentGroup('right')}>
      Move Tab ⇥
    </button>
    <button type="button" class="rd-panel-btn" onclick={() => dock?.toggleMaximizeGroup()}>
      Zen Maximize
    </button>
    <button type="button" class="rd-panel-btn rd-panel-btn--primary" onclick={spawnFromToolbar}>
      + Spawn Tab from Toolbar
    </button>
    <button type="button" class="rd-panel-btn" onclick={() => dock?.resetLayout()}>
      Reset
    </button>
  </header>

  <div style="flex: 1; min-height: 0">
    <RedDokia
      bind:this={dock}
      views={step12ViewsSchema}
      layout={step12LayoutSchema}
    />
  </div>
</div>
