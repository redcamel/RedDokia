<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { layoutState }: RedDokiaViewRenderProps = $props();

  const TOKEN_ITEMS = [
    { name: '--rd-editor-bg', label: 'Editor Background', isColor: true },
    { name: '--rd-panel-bg', label: 'Panel Background', isColor: true },
    { name: '--rd-accent', label: 'Primary Accent', isColor: true },
    { name: '--rd-border', label: 'Border Stroke', isColor: true },
    { name: '--rd-island-radius', label: 'Island Radius', isColor: false },
  ];
</script>

<!--
  [EN] Live CSS design token inspector in `rightTopEdgeBar`.
  [KO] `rightTopEdgeBar`에 배치된 실시간 CSS 디자인 토큰 프리뷰 인스펙터입니다.
-->
<div style="padding: 14px; display: flex; flex-direction: column; gap: 10px; font-size: 12px; color: var(--rd-text-main)">
  <div style="display: flex; justify-content: space-between; align-items: center">
    <span style="font-weight: 700; font-size: 13px">Token Preview</span>
    <span style="padding: 2px 8px; border-radius: 999px; background: color-mix(in srgb, var(--rd-accent) 16%, transparent); color: var(--rd-accent); font-size: 11px; font-weight: 600">
      {layoutState.themeId}
    </span>
  </div>

  <div style="display: flex; flex-direction: column; gap: 8px">
    {#each TOKEN_ITEMS as token (token.name)}
      <div style="display: flex; align-items: center; justify-content: space-between; padding: 8px 10px; border-radius: var(--rd-island-radius, 8px); background: var(--rd-editor-bg); border: 1px solid var(--rd-border)">
        <div>
          <div style="font-weight: 600">{token.label}</div>
          <code style="font-size: 11px; color: var(--rd-text-muted)">{token.name}</code>
        </div>
        {#if token.isColor}
          <span
            style="width: 24px; height: 24px; border-radius: 6px; background: var({token.name}); border: 1px solid var(--rd-border); flex-shrink: 0"
          ></span>
        {:else}
          <span style="padding: 3px 8px; border-radius: var(--rd-island-radius); border: 1.5px solid var(--rd-accent); font-size: 10.5px; color: var(--rd-accent); font-weight: 600">
            radius
          </span>
        {/if}
      </div>
    {/each}
  </div>
</div>
