<script lang="ts">
  /**
   * [EN] Mounts the Tab Right-Click Context Menu (`tabContextMenu`) workspace in Svelte 5.
   * [KO] Svelte 5 환경에서 탭 우클릭 커스텀 컨텍스트 메뉴(`tabContextMenu`) 워크스페이스를 렌더링합니다.
   */
  import {
    RedDokiaIcons,
    type RedDokiaTabContextMenuProps,
  } from 'reddokia';
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import { viewsSchema } from './viewsSchema';

  // [EN] Global tab right-click menu resolver (appends custom items below built-in items)
  // [KO] 기본 메뉴 아래에 커스텀 항목을 추가하는 전역 탭 우클릭 메뉴 리졸버
  function globalTabContextMenu({
    viewId,
    viewSchema,
    controller,
  }: RedDokiaTabContextMenuProps) {
    const currentTitle = viewSchema?.title || viewId;
    const baseTitle = (viewSchema?.params?.baseTitle as string) || currentTitle;
    const baseIcon =
      (viewSchema?.params?.baseIcon as string) || RedDokiaIcons.Activity;
    const isVerified = currentTitle.startsWith('[VERIFIED] ');
    const isHighlighted = viewSchema?.icon === RedDokiaIcons.Sparkles;
    const isModified = isVerified || isHighlighted;

    return [
      {
        id: 'toggle-verified-tag',
        label: isVerified ? 'Remove [VERIFIED] Tag' : 'Add [VERIFIED] Tag',
        icon: RedDokiaIcons.CheckCircle2,
        dividerBefore: true,
        action: () => {
          const nextTitle = isVerified
            ? currentTitle.replace('[VERIFIED] ', '')
            : `[VERIFIED] ${currentTitle}`;
          controller.updateView(viewId, {
            title: nextTitle,
            params: {
              ...viewSchema?.params,
              lastAction: isVerified
                ? 'Removed [VERIFIED] tag'
                : 'Added [VERIFIED] tag',
            },
          });
        },
      },
      {
        id: 'highlight-tab-icon',
        label: isHighlighted ? 'Restore Default Icon' : 'Highlight Tab Icon',
        icon: RedDokiaIcons.Sparkles,
        action: () => {
          controller.updateView(viewId, {
            icon: isHighlighted ? baseIcon : RedDokiaIcons.Sparkles,
            params: {
              ...viewSchema?.params,
              lastAction: isHighlighted
                ? 'Restored default tab icon'
                : 'Highlighted tab icon (Sparkles)',
            },
          });
        },
      },
      {
        id: 'reset-tab-metadata',
        label: 'Reset Tab Metadata',
        icon: RedDokiaIcons.RotateCcw,
        disabled: !isModified,
        action: () => {
          controller.updateView(viewId, {
            title: baseTitle,
            icon: baseIcon,
            params: {
              ...viewSchema?.params,
              lastAction: 'Reset tab title & icon to defaults',
            },
          });
        },
      },
    ];
  }
</script>

<RedDokia
  views={viewsSchema}
  layout={layoutSchema}
  tabContextMenu={globalTabContextMenu}
/>
