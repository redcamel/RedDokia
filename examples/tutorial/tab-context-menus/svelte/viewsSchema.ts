/**
 * [EN] Compares global `tabContextMenu` (append) against per-view `viewSchema.tabContextMenu` (`mode: "replace"`).
 * [KO] 전역 `tabContextMenu`(append)와 개별 뷰 `viewSchema.tabContextMenu`(`mode: "replace"`)를 비교합니다.
 */
import { type RedDokiaViewSchema } from 'reddokia';
import activityIcon from '../../../common/icons/activity.svg?raw';
import rotateCcwIcon from '../../../common/icons/rotate-ccw.svg?raw';
import shieldIcon from '../../../common/icons/shield.svg?raw';
import sparklesIcon from '../../../common/icons/sparkles.svg?raw';
import ContextMenuTabPanel from './ContextMenuTabPanel.svelte';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'global-menu-tab',
    title: 'Global Menu',
    icon: activityIcon,
    params: {
      menuPattern: 'Global tabContextMenu (append)',
      baseTitle: 'Global Menu',
      baseIcon: activityIcon,
      lastAction: 'Right-click this tab to see Global (append) menu',
    },
    component: ContextMenuTabPanel,
  },
  {
    id: 'per-view-menu-tab',
    title: 'Per-View Menu',
    icon: shieldIcon,
    // [EN] Per-view override: `mode: "replace"` hides built-in items and composes custom items with `defaultItems`
    // [KO] 개별 뷰 오버라이드: `mode: "replace"`로 기본 메뉴를 숨기고 `defaultItems`와 조합합니다
    tabContextMenu: {
      mode: 'replace',
      items: ({ viewId, viewSchema, controller }) => {
        const isHighlighted = viewSchema?.icon === sparklesIcon;
        return [
          {
            id: 'run-per-view-action',
            label: 'Run Per-View Action',
            icon: shieldIcon,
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
            icon: sparklesIcon,
            action: () =>
              controller.updateView(viewId, {
                icon: isHighlighted ? shieldIcon : sparklesIcon,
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
            icon: rotateCcwIcon,
            dividerBefore: true,
            disabled: !isHighlighted,
            action: () =>
              controller.updateView(viewId, {
                icon: shieldIcon,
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
      baseIcon: shieldIcon,
      lastAction: 'Right-click this tab to see Custom-Only (replace) menu',
    },
    component: ContextMenuTabPanel,
  },
];
