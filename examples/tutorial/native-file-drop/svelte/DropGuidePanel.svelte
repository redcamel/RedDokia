<!--
  [EN] Sidebar guide summarizing `onExternalNativeDrop` for OS files & HTML5 drag chips.
  [KO] OS 로컬 파일 및 HTML5 드래그 칩용 `onExternalNativeDrop` 사용법과 생성된 탭 수를 안내합니다.
-->
<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { layoutState }: RedDokiaViewRenderProps = $props();
  let runtimeCount = $derived(Object.keys(layoutState.runtimeViews ?? {}).length);
</script>

<div style="padding: 20px">
  <h3>Native Drop Guide</h3>
  <p>
    Drag <strong>Asset_Scene.glb</strong> from the top bar or drop real files
    from your OS file explorer into any docking zone.
  </p>
  <p>Dropped tabs: <strong>{runtimeCount}</strong></p>
</div>
