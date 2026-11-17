<script lang="ts">
  /**
   * [EN] Mounts the Group Header Actions (`renderGroupHeaderActions`), Tab Context Menu (`getTabContextMenuItems`), and View Duplication (`onDuplicateView`) workspace in Svelte 5.
   * [KO] Svelte 5 환경에서 그룹 헤더 버튼(`renderGroupHeaderActions`), 탭 우클릭 메뉴(`getTabContextMenuItems`), 뷰 복제(`onDuplicateView`)가 결합된 워크스페이스를 렌더링합니다.
   */
  import {
    RedDokiaIcons,
    type RedDokiaGroupHeaderRenderProps,
    type RedDokiaTabContextMenuProps,
  } from 'reddokia';
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import { viewsSchema } from './viewsSchema';

  let seq = 1;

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
          controller.updateView(viewId, { title: nextTitle });
        },
      },
    ];
  }
</script>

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
