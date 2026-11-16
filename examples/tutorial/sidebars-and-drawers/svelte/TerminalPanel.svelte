<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { width, height }: RedDokiaViewRenderProps = $props();
</script>

<!--
  [EN] Bottom push panel ('terminal') docked in the `bottom` EdgeSlot.
  [KO] `bottom` 슬롯에 배치되어 하단 EdgeBar 레일과 연동되는 터미널 패널입니다.
-->
<div style="padding: 20px">
  <h3>Terminal</h3>
  <ul>
    <li>Slot: <code>bottom</code> (Push Panel)</li>
    <li>Viewport: {Math.round(width)} × {Math.round(height)}px</li>
  </ul>
</div>
