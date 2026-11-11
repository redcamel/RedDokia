<script lang="ts">
  /**
   * [EN] Mounts the Step 24 Multi-Monitor Popout Portal workspace in Svelte 5.
   * [KO] Svelte 5 환경에서 Step 24 다중 모니터 팝아웃 포털 워크스페이스를 렌더링합니다.
   */
  import { RedDokia } from 'reddokia/svelte';
  import { step24LayoutSchema } from '../../layoutSchema';
  import { step24ViewsSchema } from './viewsSchema';
</script>

<!--
  [EN] Multi-monitor popout portal workspace
  [KO] 다중 모니터 팝아웃 포털 워크스페이스 구동
-->
<RedDokia
  views={step24ViewsSchema}
  defaultLayout={step24LayoutSchema}
  showTopBar={false}
  showStatusBar={false}
  showEdgeBars={false}
/>
