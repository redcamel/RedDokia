<script lang="ts">
  /**
   * [EN] Mounts the Bulk Close & MRU Tab Activation workspace in Svelte 5.
   * [KO] Svelte 5 환경에서 일괄 탭 닫기 및 MRU 포커스 복원 워크스페이스를 렌더링합니다.
   */
  import { RedDokia } from 'reddokia/svelte';
  import { step17LayoutSchema } from './layoutSchema';
  import { step17ViewsSchema } from './viewsSchema';
</script>

<!--
  [EN] Pure grid mode with 5 tabs for bulk-close and MRU testing
  [KO] 일괄 탭 닫기 및 MRU 복원 테스트를 위한 5개 탭 그리드 구동
-->
<RedDokia
  views={step17ViewsSchema}
  defaultLayout={step17LayoutSchema}
  showTopBar={false}
  showStatusBar={false}
  showEdgeBars={false}
/>
