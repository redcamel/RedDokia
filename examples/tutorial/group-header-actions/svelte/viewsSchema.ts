import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia/svelte';
import GroupActionsTabPanel from './GroupActionsTabPanel.svelte';
import PerViewActions from './PerViewActions.svelte';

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
