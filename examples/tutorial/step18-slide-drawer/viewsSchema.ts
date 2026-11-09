import {
  FolderTree,
  ListChecks,
  PanelBottom,
  Sliders,
  Sparkles
} from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import {
  DrawerCenterLabPanel,
  DrawerSlotBottomPanel,
  DrawerSlotLtPanel,
  DrawerSlotRbPanel,
  DrawerSlotRtPanel
} from './panels';

export const step18ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'drawer-guide-center',
    title: 'Slide-Over Drawer Lab',
    icon: Sparkles,
    closable: false,
    component: DrawerCenterLabPanel
  },
  {
    id: 'slot-view-lt',
    title: 'Project (left-top)',
    icon: FolderTree,
    component: DrawerSlotLtPanel
  },
  {
    id: 'slot-view-rt',
    title: 'Inspector Drawer (right-top)',
    icon: Sliders,
    badge: 'DRAWER',
    component: DrawerSlotRtPanel
  },
  {
    id: 'slot-view-rb',
    title: 'Tasks Drawer (right-bottom)',
    icon: ListChecks,
    badge: 'DRAWER',
    component: DrawerSlotRbPanel
  },
  {
    id: 'slot-view-bottom',
    title: 'Console (bottom)',
    icon: PanelBottom,
    component: DrawerSlotBottomPanel
  }
];
