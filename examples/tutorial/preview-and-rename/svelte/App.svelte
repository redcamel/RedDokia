<script lang="ts">
  /**
   * [EN] Mounts the Italic Preview Tab (`preview: true`) & Runtime Tab Title Update (`updateView`) workspace in Svelte 5.
   * [KO] Svelte 5 환경에서 이탤릭 프리뷰 탭(`preview: true`) 승격 및 `updateView()`를 통한 탭 제목 변경 워크스페이스를 렌더링합니다.
   */
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import { viewsSchema } from './viewsSchema';
</script>

<RedDokia views={viewsSchema} layout={layoutSchema} />
