import { Compass, Grid, Layers, Maximize2 } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import {
  QuadGuideTlPanel,
  QuadPanelBl,
  QuadPanelBr,
  QuadPanelTr
} from './panels';

export const step02ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'quad-guide-tl',
    title: 'Quad A · 2D Corner Guide',
    icon: Grid,
    closable: false,
    component: QuadGuideTlPanel
  },
  {
    id: 'quad-panel-tr',
    title: 'Quad B · Top Right',
    icon: Compass,
    closable: false,
    component: QuadPanelTr
  },
  {
    id: 'quad-panel-bl',
    title: 'Quad C · Bottom Left',
    icon: Layers,
    closable: false,
    component: QuadPanelBl
  },
  {
    id: 'quad-panel-br',
    title: 'Quad D · Bottom Right',
    icon: Maximize2,
    closable: false,
    component: QuadPanelBr
  }
];
