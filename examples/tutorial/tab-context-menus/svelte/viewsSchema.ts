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
      baseTitle: 'Global Menu',
      baseIcon: activityIcon,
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
