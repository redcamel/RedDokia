<script lang="ts">
  /**
   * [EN] Mounts the Group Header Actions & Tab Context Menu workspace in Svelte 5.
   * [KO] Svelte 5 환경에서 그룹 헤더 액션 스니펫과 탭 우클릭 메뉴 확장이 적용된 워크스페이스를 렌더링합니다.
   */
  import type {
    RedDokiaGroupHeaderRenderProps,
    RedDokiaTabContextMenuProps,
  } from 'reddokia';
  import { RedDokia } from 'reddokia/svelte';
  import { step19LayoutSchema } from './layoutSchema';
  import { step19ViewsSchema } from './viewsSchema';

  const BASE_TEMPLATE_IDS = new Set(['hcm-task-1', 'hcm-task-2', 'hcm-logs']);
  let seq = 2;

  // [EN] Append custom items (`[VERIFIED] Tag` and `Duplicate Right`) to the tab right-click menu
  // [KO] 탭 우클릭 컨텍스트 메뉴에 커스텀 항목(`[VERIFIED] Tag`, `Duplicate Right`) 추가
  function getTabContextMenuItems({
    viewId,
    viewSpec,
    groupId,
    controller,
  }: RedDokiaTabContextMenuProps) {
    return [
      {
        id: 'toggle-verified-tag',
        label: '[VERIFIED] Tag',
        icon: 'CheckCircle2' as const,
        dividerBefore: true,
        action: () => {
          const current = viewSpec?.title || viewId;
          const nextTitle = current.startsWith('[VERIFIED] ')
            ? current.replace('[VERIFIED] ', '')
            : `[VERIFIED] ${current}`;
          controller.renameView(viewId, nextTitle);
        },
      },
      {
        id: 'duplicate-tab-right',
        label: 'Duplicate Right',
        icon: 'Columns' as const,
        action: () => {
          seq += 1;
          const dupId = `${viewId}-copy-${seq}`;
          const templateId =
            viewSpec?.templateId ||
            (BASE_TEMPLATE_IDS.has(viewId) ? viewId : 'hcm-task-1');
          controller.registerView(
            {
              id: dupId,
              templateId,
              title: `${viewSpec?.title || viewId} (Copy)`,
              icon: viewSpec?.icon || 'Layers',
              closable: true,
            },
            { open: false }
          );
          controller.dockViewToGroup(dupId, groupId, 'right');
        },
      },
    ];
  }

  // [EN] Called when splitting a group that only has 1 tab open
  // [KO] 탭이 1개만 열린 그룹을 분할할 때 복제할 뷰 스키마를 반환
  function onDuplicateView(sourceViewId: string) {
    seq += 1;
    const templateId = BASE_TEMPLATE_IDS.has(sourceViewId)
      ? sourceViewId
      : 'hcm-logs';
    return {
      id: `${sourceViewId}-dup-${seq}`,
      templateId,
      title: `Replica #${seq}`,
      icon: 'Terminal' as const,
      closable: true,
    };
  }
</script>

<!--
  [EN] Inject a `+ New Tab` button into every group header action bar
  [KO] 모든 그룹 헤더 우측 액션 바에 `+ New Tab` 버튼을 주입하는 스니펫
-->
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
      controller.openView(`hcm-dynamic-${seq}`, {
        templateId: 'hcm-task-1',
        targetGroupId: group.id,
        title: `Task #${seq}`,
        icon: 'Sparkles',
        closable: true,
      });
    }}
  >
    + New Tab
  </button>
{/snippet}

<RedDokia
  views={step19ViewsSchema}
  defaultLayout={step19LayoutSchema}
  showTopBar={false}
  showStatusBar={false}
  showEdgeBars={false}
  renderGroupHeaderActions={headerActions}
  {getTabContextMenuItems}
  {onDuplicateView}
/>
