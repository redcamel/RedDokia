<script lang="ts">
  /**
   * [EN] Controls the workspace from external toolbar buttons in Svelte 5 using `bind:this`.
   * [KO] Svelte 5에서 `bind:this`로 외부 버튼에서 포커스 이동·탭 이동·최대화를 직접 호출합니다.
   */
  import { RedDokiaGrid, type RedDokiaSvelteComponentInstance } from 'reddokia/svelte';
  import { step20LayoutSchema } from './layoutSchema';
  import { step20ViewsSchema } from './viewsSchema';

  let dock: RedDokiaSvelteComponentInstance | undefined = $state();
</script>

<div style="width: 100%; height: 100%; display: flex; flex-direction: column">
  <header style="display: flex; gap: 8px; padding: 8px">
    <button onclick={() => dock?.focusAdjacentGroup('left')}>← Focus Left</button>
    <button onclick={() => dock?.focusAdjacentGroup('right')}>Focus Right →</button>
    <button onclick={() => dock?.moveActiveViewToAdjacentGroup('right')}>Move Tab ⇥</button>
    <button onclick={() => dock?.toggleMaximizeGroup()}>Zen Maximize</button>
    <button onclick={() => dock?.resetLayout()}>Reset</button>
  </header>

  <div style="flex: 1; min-height: 0">
    <RedDokiaGrid
      bind:this={dock}
      views={step20ViewsSchema}
      defaultLayout={step20LayoutSchema}
    />
  </div>
</div>
