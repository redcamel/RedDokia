<script lang="ts">
  /**
   * [EN] Mounts an IDE workspace combining an EdgeBar docked sidebar (`edgeBar: true`) and a Slide-Over Drawer (`drawer: true`) in Svelte 5.
   * [KO] Svelte 5 환경에서 `layoutSchema`로 선언한 EdgeBar 사이드바(`edgeBar: true`)와 슬라이드 오버 드로어(`drawer: true`)를 렌더링합니다.
   */
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import { viewsSchema } from './viewsSchema';
</script>

<RedDokia
  views={viewsSchema}
  layout={layoutSchema}
/>
