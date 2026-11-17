<script lang="ts">
  /**
   * [EN] Mounts the Runtime Layout Switching (`setLayout` & `resetLayout`) workspace in Svelte 5.
   * [KO] Svelte 5 환경에서 런타임 레이아웃 스키마 전환(`setLayout` 및 `resetLayout`) 워크스페이스를 렌더링합니다.
   */
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import { viewsSchema } from './viewsSchema';
</script>

<RedDokia views={viewsSchema} layout={layoutSchema} />
