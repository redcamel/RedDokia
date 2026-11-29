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
      baseTitle: 'Global Menu',
      baseIcon: activityIcon,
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
        const isDirty = Boolean(viewSchema?.dirty);
        const isHighlighted = viewSchema?.icon === sparklesIcon;
        return [
          {
            id: 'toggle-dirty',
            label: isDirty ? 'Clear Dirty Dot (●)' : 'Mark Dirty (●)',
            icon: shieldIcon,
            action: () => controller.updateView(viewId, { dirty: !isDirty }),
          },
          {
            id: 'toggle-tab-icon',
            label: isHighlighted ? 'Restore Default Icon' : 'Highlight Tab Icon',
            icon: sparklesIcon,
            action: () =>
              controller.updateView(viewId, {
                icon: isHighlighted ? shieldIcon : sparklesIcon,
              }),
          },
          {
            id: 'reset-tab',
            label: 'Reset Tab',
            icon: rotateCcwIcon,
            dividerBefore: true,
            disabled: !isDirty && !isHighlighted,
            action: () =>
              controller.updateView(viewId, {
                dirty: false,
                icon: shieldIcon,
              }),
          },
        ];
      },
    },
    params: {
      baseTitle: 'Per-View Menu',
      baseIcon: shieldIcon,
    },
    component: ContextMenuTabPanel,
  },
];
