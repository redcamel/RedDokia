<script lang="ts">
  /**
   * [EN] Mounts the Slide-Over Overlay Drawer workspace (`edgeDrawerSlots: ['left-top', 'right-top']`) in Svelte 5.
   * [KO] Svelte 5 환경에서 `left-top`, `right-top` 슬롯을 오버레이 드로어(`edgeDrawerSlots`)로 구성한 워크스페이스를 렌더링합니다.
   */
  import { RedDokia } from 'reddokia/svelte';
  import { step07LayoutSchema } from './layoutSchema';
  import { step07ViewsSchema } from './viewsSchema';
</script>

<RedDokia
  views={step07ViewsSchema}
  defaultLayout={step07LayoutSchema}
  edgeDrawerSlots={['left-top', 'right-top']}
  showTopBar={false}
  showStatusBar={false}
/>
