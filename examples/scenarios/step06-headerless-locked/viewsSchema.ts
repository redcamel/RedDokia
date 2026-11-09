import { LayoutDashboard, Lock } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import {
  HeaderlessLockedGuidePanel,
  KioskCanvasWidgetPanel
} from './panels';

export const step06ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'headerless-locked-guide',
    title: 'Headerless & Locked Lab',
    icon: Lock,
    closable: false,
    component: HeaderlessLockedGuidePanel
  },
  {
    id: 'kiosk-canvas-widget',
    title: 'Kiosk Widget (showHeader: false)',
    icon: LayoutDashboard,
    component: KioskCanvasWidgetPanel
  }
];
