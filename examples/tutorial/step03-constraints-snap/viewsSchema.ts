import { ArrowLeftRight, Minimize2, ShieldCheck } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import {
  CascadeRightPanel,
  ConstraintGuideCenterPanel,
  SnapLeftPanel
} from './panels';

export const step03ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'constraint-guide-center',
    title: '2-Pass Constraint & Snap Lab',
    icon: ShieldCheck,
    closable: false,
    component: ConstraintGuideCenterPanel
  },
  {
    id: 'snap-left-panel',
    title: 'Snap Sidebar (180~340px)',
    icon: Minimize2,
    closable: false,
    component: SnapLeftPanel
  },
  {
    id: 'cascade-right-panel',
    title: 'Right Inspector (min 190px)',
    icon: ArrowLeftRight,
    closable: false,
    component: CascadeRightPanel
  }
];
