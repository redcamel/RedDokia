<!--
  [EN] Right EdgeBar panel: tests single tool-window EdgeBar floating (flat header, no close ×, Dock Back to EdgeBar).
  [KO] 우측 에지바 패널: 단일 도구 창 에지바 플로팅(플랫 헤더 · 닫기 불가 · 에지바로 다시 도킹)을 테스트합니다.
-->
<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { viewId, viewSchema, groupId, isFloating, isPopout, controller }: RedDokiaViewRenderProps =
    $props();
</script>

<div style="padding: 20px">
  <h3>3. {viewSchema?.title ?? viewId}</h3>
  <ul>
    <li>Floats with a flat tool-window header and no close (×) button</li>
    <li>
      <code>isFloating</code>: <strong>{Boolean(isFloating)}</strong> ·
      <code>isPopout</code>: <strong>{Boolean(isPopout)}</strong>
    </li>
    <li>Cannot be dropped into main content panels — returns to its EdgeBar</li>
  </ul>
  {#if !isPopout}
    {#if isFloating && groupId}
      <button
        type="button"
        onclick={() => controller.redockFloatingGroup(groupId)}
      >
        Dock Back to EdgeBar
      </button>
    {:else}
      <button type="button" onclick={() => controller.floatView(viewId)}>
        Float EdgeBar Panel
      </button>
    {/if}
  {/if}
</div>
