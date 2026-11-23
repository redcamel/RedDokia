<script lang="ts">
  /**
   * [EN] Mounts the Tab Context Menu (`getTabContextMenuItems`) and Live Tab Metadata (`updateView`) workspace in Svelte 5.
   * [KO] Svelte 5 환경에서 탭 우클릭 컨텍스트 메뉴 확장(`getTabContextMenuItems`)과 실시간 탭 상태 제어(`updateView`) 워크스페이스를 렌더링합니다.
   */
  import {
    RedDokiaIcons,
    type RedDokiaTabContextMenuProps,
  } from 'reddokia';
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import GroupActions from './GroupActions.svelte';
  import { viewsSchema } from './viewsSchema';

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

<RedDokia
  views={viewsSchema}
  layout={layoutSchema}
  renderGroupActions={GroupActions}
  {getTabContextMenuItems}
/>
