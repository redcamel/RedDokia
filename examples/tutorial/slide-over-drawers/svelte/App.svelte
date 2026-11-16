<script lang="ts">
  /**
   * [EN] Mounts an IDE workspace comparing a docked sidebar (`leftTopEdgeBar`) with a Slide-Over Drawer (`drawer: true`) in Svelte 5.
   * [KO] Svelte 5 환경에서 고정 그리드 사이드바(`leftTopEdgeBar`)와 슬라이드 오버 드로어(`drawer: true`)를 렌더링합니다.
   */
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import { viewsSchema } from './viewsSchema';
</script>

<RedDokia
  views={viewsSchema}
  layout={layoutSchema}
/>
