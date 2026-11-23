<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { width, height }: RedDokiaViewRenderProps = $props();
</script>

<!--
  [EN] Bottom console panel ('console') displaying live viewport bounds.
  [KO] 실시간 뷰포트 크기를 표시하는 하단 콘솔 패널입니다.
-->
<div style="padding: 20px">
  <h3>Console</h3>
  <ul>
    <li>Status: 0 errors · 120fps solver active</li>
    <li>Viewport: {Math.round(width)} × {Math.round(height)}px</li>
  </ul>
</div>
