<!--
  [EN] Compares global `groupActions` (left panel) against per-view `viewSchema.groupActions` (right panel) in Svelte 5.
  [KO] Svelte 5 환경에서 전역 `groupActions`(좌측)와 개별 뷰 전용 `viewSchema.groupActions`(우측) 헤더 액션을 비교합니다.
-->
<script lang="ts">
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import GlobalActions from './GlobalActions.svelte';
  import { viewsSchema } from './viewsSchema';

  // [EN] Global header actions shown on every group unless the active view defines `viewSchema.groupActions`
  // [KO] 활성 뷰에 `viewSchema.groupActions`가 없을 때 모든 그룹 헤더 우측에 표시되는 전역 액션 슬롯
  const groupActions = GlobalActions;
</script>

<RedDokia
  views={viewsSchema}
  layout={layoutSchema}
  {groupActions}
/>
