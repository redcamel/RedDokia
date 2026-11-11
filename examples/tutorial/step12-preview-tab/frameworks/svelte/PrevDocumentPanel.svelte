<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives live `viewId`, `viewSpec`, and `controller` props via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 실시간 뷰 스펙(`viewSpec`)과 제어 API(`controller`)를 주입받습니다
  let { viewId, viewSpec, controller }: RedDokiaViewRenderProps = $props();

  const isPreview = $derived(Boolean(viewSpec?.preview));
</script>

<div class="rd-panel-root">
  <div class="rd-panel-row-between">
    <span class="rd-panel-title">{viewSpec?.title ?? viewId}</span>
    <span
      style={`display: inline-flex; align-items: center; min-height: 26px; box-sizing: border-box; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; font-family: var(--rd-font-mono); background: var(--rd-group-header-bg); border: 1px solid var(--rd-border); color: ${isPreview ? 'var(--rd-accent-teal)' : 'var(--rd-accent)'}`}
    >
      {isPreview ? 'PREVIEW (ITALIC)' : 'PERMANENT TAB'}
    </span>
  </div>

  <div class="rd-panel-body">
    {isPreview
      ? 'Single-clicking in the explorer reuses a single italic preview slot without cluttering your tab bar.'
      : 'This document has been promoted to a permanent tab and will stay open when previewing other files.'}
  </div>

  <pre
    style="padding: 14px 16px; border-radius: 10px; background: var(--rd-panel-bg); border: 1px solid var(--rd-border); font-family: var(--rd-font-mono); font-size: 13px; line-height: 1.65; font-variant-numeric: tabular-nums; margin: 0; overflow: auto"
  >{(viewSpec?.params?.snippet as string) ?? ''}</pre>

  <!--
    [EN] Promote this preview tab to a permanent tab programmatically
    [KO] 현재 프리뷰 탭을 영구 탭으로 프로그래밍 방식 승격
  -->
  {#if isPreview}
    <button
      type="button"
      style="min-height: 34px; padding: 8px 14px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; background: var(--rd-accent); border: 1px solid var(--rd-accent); color: var(--rd-text-on-accent, #ffffff); align-self: flex-start"
      onclick={() => controller.promotePreviewView(viewId)}
    >
      Promote to Permanent Tab
    </button>
  {/if}
</div>
