/**
 * [EN] Compares global `tabContextMenu` (append) against per-view `viewSchema.tabContextMenu` (`mode: "replace"`).
 * [KO] 전역 `tabContextMenu`(append)와 개별 뷰 `viewSchema.tabContextMenu`(`mode: "replace"`)를 비교합니다.
 */
import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import ContextMenuTabPanel from './ContextMenuTabPanel.svelte';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'global-menu-tab',
    title: 'Global Menu',
    icon: RedDokiaIcons.Activity,
    params: {
      menuPattern: 'Global tabContextMenu (append)',
      baseTitle: 'Global Menu',
      baseIcon: RedDokiaIcons.Activity,
      lastAction: 'Right-click this tab to see Global (append) menu',
    },
    component: ContextMenuTabPanel,
  },
  {
    id: 'per-view-menu-tab',
    title: 'Per-View Menu',
    icon: RedDokiaIcons.Shield,
    // [EN] Per-view override: `mode: "replace"` hides built-in items and composes custom items with `defaultItems`
    // [KO] 개별 뷰 오버라이드: `mode: "replace"`로 기본 메뉴를 숨기고 `defaultItems`와 조합합니다
    tabContextMenu: {
      mode: 'replace',
      items: ({ viewId, viewSchema, controller }) => {
        const isHighlighted = viewSchema?.icon === RedDokiaIcons.Sparkles;
        return [
          {
            id: 'run-per-view-action',
            label: 'Run Per-View Action',
            icon: RedDokiaIcons.Shield,
            action: () =>
              controller.updateView(viewId, {
                params: {
                  ...viewSchema?.params,
                  lastAction: 'Ran Per-View Action (replace mode)',
                },
              }),
          },
          {
            id: 'toggle-tab-icon',
            label: isHighlighted ? 'Restore Default Icon' : 'Highlight Tab Icon',
            icon: RedDokiaIcons.Sparkles,
            action: () =>
              controller.updateView(viewId, {
                icon: isHighlighted ? RedDokiaIcons.Shield : RedDokiaIcons.Sparkles,
                params: {
                  ...viewSchema?.params,
                  lastAction: isHighlighted
                    ? 'Restored default tab icon'
                    : 'Highlighted tab icon (Sparkles)',
                },
              }),
          },
          {
            id: 'reset-tab-icon',
            label: 'Reset Icon',
            icon: RedDokiaIcons.RotateCcw,
            dividerBefore: true,
            disabled: !isHighlighted,
            action: () =>
              controller.updateView(viewId, {
                icon: RedDokiaIcons.Shield,
                params: {
                  ...viewSchema?.params,
                  lastAction: 'Reset Per-View Menu icon',
                },
              }),
          },
        ];
      },
    },
    params: {
      menuPattern: "Per-View tabContextMenu ({ mode: 'replace' })",
      baseTitle: 'Per-View Menu',
      baseIcon: RedDokiaIcons.Shield,
      lastAction: 'Right-click this tab to see Custom-Only (replace) menu',
    },
    component: ContextMenuTabPanel,
  },
];
