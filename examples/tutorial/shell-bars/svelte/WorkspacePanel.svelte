<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { width, height, controller }: RedDokiaViewRenderProps = $props();
</script>

<!--
  [EN] Left workspace sidebar panel ('workspace') synchronized with the EdgeBar rail and StatusBar.
  [KO] 좌측 EdgeBar 레일 및 하단 StatusBar 카운터와 연동되는 사이드바 패널입니다.
-->
<div style="padding: 20px">
  <h3>Workspace</h3>
  <ul>
    <li>Size: {Math.round(width)} × {Math.round(height)}px</li>
    <li>Synced with left EdgeBar rail and StatusBar</li>
  </ul>
  <button type="button" onclick={() => controller.toggleLeftColumn()}>
    Hide Sidebar
  </button>
</div>
