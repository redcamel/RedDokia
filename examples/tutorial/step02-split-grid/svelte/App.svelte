<script lang="ts">
  /**
   * [EN] Mounts a 2×2 multi-split grid with a 4-way center (+) resize intersection in Svelte 5.
   * [KO] Svelte 5 환경에서 2×2 다중 분할 그리드와 정중앙 십자(+) 4방향 동시 리사이즈를 렌더링합니다.
   */
  import { RedDokia } from 'reddokia/svelte';
  import { step02LayoutSchema } from '../layoutSchema';
  import { step02ViewsSchema } from './viewsSchema';
</script>

<RedDokia
  views={step02ViewsSchema}
  layout={step02LayoutSchema}
/>
