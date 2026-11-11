<script lang="ts">
  /**
   * [EN] Mounts the Step 27 Layout Time Machine (Undo / Redo) workspace in Svelte 5.
   * [KO] Svelte 5 환경에서 Step 27 레이아웃 타임머신(Undo / Redo) 워크스페이스를 렌더링합니다.
   */
  import { RedDokia } from 'reddokia/svelte';
  import { step27LayoutSchema } from '../../layoutSchema';
  import { step27ViewsSchema } from './viewsSchema';
</script>

<!--
  [EN] Layout Time Machine workspace with structural Undo/Redo history
  [KO] 구조적 Undo/Redo 히스토리를 지원하는 레이아웃 타임머신 워크스페이스
-->
<RedDokia
  views={step27ViewsSchema}
  defaultLayout={step27LayoutSchema}
  showTopBar={false}
  showStatusBar={false}
/>
