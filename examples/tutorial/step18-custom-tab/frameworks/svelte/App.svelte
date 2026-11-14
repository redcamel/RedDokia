<script lang="ts">
  /**
   * [EN] Mounts the Custom Tab Renderer workspace in Svelte 5 using a custom `tab` snippet.
   * [KO] Svelte 5 환경에서 `tab` 스니펫으로 커스텀 탭 헤더를 렌더링합니다.
   */
  import type { RedDokiaTabRenderProps } from 'reddokia';
  import { RedDokia } from 'reddokia/svelte';
  import { step18LayoutSchema } from './layoutSchema';
  import { step18ViewsSchema } from './viewsSchema';

  function getDotColor(status?: unknown): string {
    if (status === 'critical') return 'var(--rd-color-danger, #fb7185)';
    if (status === 'warning') return 'var(--rd-color-warning, #fbbf24)';
    return 'var(--rd-color-success, #34d399)';
  }
</script>

<!--
  [EN] Custom tab snippet adding a live health dot, latency badge, and active underline
  [KO] 상태 점, 지연시간 배지, 활성 하단 바를 탭 헤더에 렌더링하는 커스텀 스니펫
-->
{#snippet customTab({ viewId, viewSpec, isActive, close }: RedDokiaTabRenderProps)}
  <span
    style="width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; background: {getDotColor(viewSpec?.params?.status)};"
  ></span>
  <span class="rd-tab-title rd-tab__title">{viewSpec?.title ?? viewId}</span>
  {#if viewSpec?.params?.latency}
    <span
      style="
        padding: 1px 6px;
        border-radius: 5px;
        border: 1px solid var(--rd-border);
        background: var(--rd-panel-bg);
        color: var(--rd-text-muted);
        font-family: var(--rd-font-mono);
        font-size: 12px;
        font-weight: 600;
        line-height: 1.3;
      "
    >
      {viewSpec.params.latency}
    </span>
  {/if}
  <button
    type="button"
    class="rd-tab-close rd-tab__btn rd-tab__btn--close"
    onclick={(e) => {
      e.stopPropagation();
      close();
    }}
  >
    ×
  </button>
  {#if isActive}
    <span
      style="
        position: absolute;
        left: 8px;
        right: 8px;
        bottom: 0;
        height: 2px;
        border-radius: 2px;
        background: linear-gradient(90deg, var(--rd-accent), var(--rd-accent-teal));
        pointer-events: none;
      "
    ></span>
  {/if}
{/snippet}

<RedDokia
  views={step18ViewsSchema}
  defaultLayout={step18LayoutSchema}
  showTopBar={false}
  showStatusBar={false}
  showEdgeBars={false}
  renderTab={customTab}
/>
