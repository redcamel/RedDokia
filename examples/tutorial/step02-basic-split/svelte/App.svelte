<script lang="ts">
  /**
   * [EN] Mounts a 3-pane horizontal & vertical split workspace in Svelte 5.
   * [KO] Svelte 5에서 `{ left, right, rightBottom }` 3분할 워크스페이스를 렌더링합니다.
   */
  import { RedDokia } from 'reddokia/svelte';
  import { step02LayoutSchema } from '../layoutSchema';
  import { step02ViewsSchema } from './viewsSchema';
</script>

<RedDokia
  views={step02ViewsSchema}
  layout={step02LayoutSchema}
/>
