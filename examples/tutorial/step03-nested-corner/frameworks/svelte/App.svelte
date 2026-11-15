<script lang="ts">
  /**
   * [EN] Mounts a 2×2 quad grid in Svelte 5 with 2D center intersection (+) resizing.
   * [KO] Svelte 5에서 중앙 십자(+) 교차점으로 4개 패널을 동시에 조절하는 2×2 4분할 그리드를 렌더링합니다.
   */
  import { RedDokiaGrid } from 'reddokia/svelte';
  import { step03LayoutSchema } from './layoutSchema';
  import { step03ViewsSchema } from './viewsSchema';
</script>

<RedDokiaGrid
  views={step03ViewsSchema}
  defaultLayout={step03LayoutSchema}
/>
