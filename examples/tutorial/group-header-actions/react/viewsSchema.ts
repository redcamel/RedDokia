import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia/react';
import GroupActionsTabPanel from './GroupActionsTabPanel';
import PerViewActions from './PerViewActions';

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
