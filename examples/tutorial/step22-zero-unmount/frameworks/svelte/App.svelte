<script lang="ts">
  /**
   * [EN] Mounts the Zero-Unmount Keep-Alive & Eager/Lazy Mount workspace in Svelte 5.
   * [KO] Svelte 5 환경에서 무언마운트(Zero-Unmount) 호스트 보존 및 Eager/Lazy 마운트 워크스페이스를 렌더링합니다.
   */
  import { RedDokia } from 'reddokia/svelte';
  import { step22LayoutSchema } from './layoutSchema';
  import { step22ViewsSchema } from './viewsSchema';
</script>

<!--
  [EN] Pure grid mode with Zero-Unmount Keep-Alive reparenting
  [KO] 무언마운트(Zero-Unmount) 호스트 보존 그리드 구동
-->
<RedDokia
  views={step22ViewsSchema}
  defaultLayout={step22LayoutSchema}
  showTopBar={false}
  showStatusBar={false}
  showEdgeBars={false}
/>
