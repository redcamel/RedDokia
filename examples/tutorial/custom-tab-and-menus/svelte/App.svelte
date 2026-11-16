<script lang="ts">
  /**
   * [EN] Mounts the Custom Tab (`renderTab`), Group Header Actions (`renderGroupHeaderActions`), and Tab Context Menu (`getTabContextMenuItems`) workspace in Svelte 5.
   * [KO] Svelte 5 환경에서 커스텀 탭 스니펫(`renderTab`), 그룹 헤더 버튼(`renderGroupHeaderActions`), 탭 우클릭 메뉴(`getTabContextMenuItems`)가 결합된 워크스페이스를 렌더링합니다.
   */
  import { RedDokiaIcons, type RedDokiaGroupHeaderRenderProps,
    RedDokiaTabContextMenuProps,
    RedDokiaTabRenderProps,
  } from 'reddokia';
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import { viewsSchema } from './viewsSchema';

  let seq = 1;

  function getDotColor(status?: unknown): string {
    if (status === 'critical') return 'var(--rd-color-danger, #fb7185)';
    if (status === 'warning') return 'var(--rd-color-warning, #fbbf24)';
    return 'var(--rd-color-success, #34d399)';
  }

  function getTabContextMenuItems({
    viewId,
    viewSpec,
    controller,
  }: RedDokiaTabContextMenuProps) {
    return [
      {
        id: 'toggle-verified-tag',
        label: 'Toggle [VERIFIED] Tag',
        icon: RedDokiaIcons.CheckCircle2,
        dividerBefore: true,
        action: () => {
          const current = viewSpec?.title || viewId;
          const nextTitle = current.startsWith('[VERIFIED] ')
            ? current.replace('[VERIFIED] ', '')
            : `[VERIFIED] ${current}`;
          controller.renameView(viewId, nextTitle);
        },
      },
    ];
  }
</script>

{#snippet customTab({ viewId, viewSpec, close }: RedDokiaTabRenderProps)}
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
{/snippet}

{#snippet headerActions({ group, controller }: RedDokiaGroupHeaderRenderProps)}
  <button
    type="button"
    style="
      height: 26px;
      padding: 0 10px;
      display: inline-flex;
      align-items: center;
      border-radius: 6px;
      border: 1px solid var(--rd-border);
      background: var(--rd-panel-bg);
      color: var(--rd-accent-teal);
      font-family: var(--rd-font-mono);
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    "
    onclick={(e) => {
      e.stopPropagation();
      seq += 1;
      controller.openView(`service-node-${seq}`, {
        templateId: 'api-gateway',
        targetGroupId: group.id,
        title: `Worker #${seq}`,
        icon: RedDokiaIcons.Activity,
        params: { status: 'healthy', latency: '8ms' },
      });
    }}
  >
    + New Tab
  </button>
{/snippet}

<RedDokia
  views={viewsSchema}
  layout={layoutSchema}
  showGroupHeaderActions={true}
  showTopBar={false}
  showStatusBar={false}
  showEdgeBars={false}
  renderTab={customTab}
  renderGroupHeaderActions={headerActions}
  {getTabContextMenuItems}
  onDuplicateView={(sourceViewId) => ({
    id: `${sourceViewId}-dup-${++seq}`,
    templateId: 'api-gateway',
    title: `Replica #${seq}`,
    icon: RedDokiaIcons.Activity,
    params: { status: 'healthy', latency: '6ms' },
  })}
/>
