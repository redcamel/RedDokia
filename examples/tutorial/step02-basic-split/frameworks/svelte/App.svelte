<script lang="ts">
  /**
   * [EN] Mounts a horizontal (`row`) and vertical (`col`) split grid in Svelte 5.
   * [KO] Svelte 5에서 가로(`row`)와 세로(`col`) 분할을 조합한 워크스페이스를 렌더링합니다.
   */
  import { RedDokiaGrid } from 'reddokia/svelte';
  import { step02LayoutSchema } from './layoutSchema';
  import { step02ViewsSchema } from './viewsSchema';
</script>

<RedDokiaGrid
  views={step02ViewsSchema}
  defaultLayout={step02LayoutSchema}
/>
