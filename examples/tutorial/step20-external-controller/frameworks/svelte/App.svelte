<script lang="ts">
  /**
   * [EN] Mounts an external host toolbar above `<RedDokia />` in Svelte 5 and controls it via `onReady(controller)`.
   * [KO] Svelte 5 환경에서 `<RedDokia />` 상단 외부 툴바와 `onReady(controller)` 핸들을 연결합니다.
   */
  import type { RedDokiaController } from 'reddokia';
  import { RedDokia } from 'reddokia/svelte';
  import { step20LayoutSchema } from './layoutSchema';
  import { step20ViewsSchema } from './viewsSchema';

  let controller = $state<RedDokiaController | null>(null);
  let activeGroupId = $state('ext-center');
  let isZen = $state(false);
</script>

<!--
  [EN] External Host Toolbar + Pure Grid Stage
  [KO] 외부 호스트 툴바 및 도킹 그리드 스테이지 구성
-->
<div style="width: 100%; height: 100%; display: flex; flex-direction: column">
  <div>
    <button type="button" onclick={() => controller?.focusAdjacentGroup('left')}>← Focus Left</button>
    <button type="button" onclick={() => controller?.focusAdjacentGroup('right')}>Focus Right →</button>
    <button type="button" onclick={() => controller?.moveActiveViewToAdjacentGroup('right')}>Move Tab Right ⇥</button>
    <button type="button" onclick={() => controller?.toggleMaximizeGroup()}>
      {isZen ? 'Exit Zen Mode' : 'Zen Mode'}
    </button>
    <button type="button" onclick={() => controller?.resetLayout()}>Reset</button>
    <span>activeGroup: {activeGroupId}</span>
  </div>
  <div style="flex: 1; min-height: 0">
    <RedDokia
      views={step20ViewsSchema}
      defaultLayout={step20LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      onReady={(ctrl) => (controller = ctrl)}
      onLayoutChange={(state) => {
        activeGroupId = state.activeGroupId;
        isZen = Boolean(state.maximizedGroupId);
      }}
    />
  </div>
</div>
