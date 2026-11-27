import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia/vue';
import GroupActionsTabPanel from './GroupActionsTabPanel.vue';
import PerViewActions from './PerViewActions.vue';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'global-actions-tab',
    title: 'Global Actions',
    icon: RedDokiaIcons.Layout,
    component: GroupActionsTabPanel,
  },
  {
    id: 'per-view-actions-tab',
    title: 'Per-View Actions',
    icon: RedDokiaIcons.Sliders,
    groupActions: PerViewActions,
    component: GroupActionsTabPanel,
  },
];
