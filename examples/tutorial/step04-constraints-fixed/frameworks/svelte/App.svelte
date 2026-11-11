<script lang="ts">
  /**
   * [EN] Mounts the constrained 3-column workspace (`minSize`, `maxSize`, `fixed`, `snap`) in Svelte 5.
   * [KO] Svelte 5 환경에서 크기 제약(`minSize`/`maxSize`), 고정 픽셀(`fixed`), 자동 스냅(`snap`) 워크스페이스를 렌더링합니다.
   */
  import { RedDokia } from 'reddokia/svelte';
  import { step04LayoutSchema } from './layoutSchema';
  import { step04ViewsSchema } from './viewsSchema';
</script>

<RedDokia
  views={step04ViewsSchema}
  defaultLayout={step04LayoutSchema}
  showTopBar={false}
  showStatusBar={false}
/>
