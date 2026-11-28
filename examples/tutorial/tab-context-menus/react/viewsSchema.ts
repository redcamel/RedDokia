import { type RedDokiaViewSchema } from 'reddokia';
import activityIcon from '../../../common/icons/activity.svg?raw';
import rotateCcwIcon from '../../../common/icons/rotate-ccw.svg?raw';
import shieldIcon from '../../../common/icons/shield.svg?raw';
import sparklesIcon from '../../../common/icons/sparkles.svg?raw';
import ContextMenuTabPanel from './ContextMenuTabPanel';

/**
 * [EN] Two-tab view registry contrasting global vs per-view `tabContextMenu`:
 * [EN] - `global-menu-tab`: inherits global `tabContextMenu` (`append`)
 * [EN] - `per-view-menu-tab`: overrides via per-view `tabContextMenu: { mode: 'replace', items }`
 * [KO] 전역 vs 개별 `tabContextMenu`를 2개 탭으로 비교하는 뷰 레지스트리입니다:
 * [KO] - `global-menu-tab`: 전역 `tabContextMenu` 적용 (`append`)
 * [KO] - `per-view-menu-tab`: 개별 `viewSchema.tabContextMenu: { mode: 'replace', items }` 적용
 */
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
