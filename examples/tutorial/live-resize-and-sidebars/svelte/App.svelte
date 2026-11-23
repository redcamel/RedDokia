<script lang="ts">
  /**
   * [EN] Combines side panel toggle (`toggleSidePanel`) with real-time `onViewResize` telemetry in Svelte 5.
   * [KO] Svelte 5에서 사이드 패널 토글(`toggleSidePanel`)과 실시간 리사이즈 스트림(`onViewResize`)을 시연합니다.
   */
  import type { RedDokiaResizeEvent } from 'reddokia';
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import { writeResizeStreamDom } from './ResizeStreamPanel.svelte';
  import { viewsSchema } from './viewsSchema';

  function handleViewResize(event: RedDokiaResizeEvent) {
    writeResizeStreamDom(event.viewId, event.width, event.height);
  }
</script>

<RedDokia
  views={viewsSchema}
  layout={layoutSchema}
  onViewResize={handleViewResize}
/>
