import { History, Layers } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import {
  TmDraggableDocPanel,
  TmGuideMainPanel,
  TmSidePanel
} from './panels';

export const step20ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'tm-guide-main',
    title: 'Layout Time-Machine (Alt+Z)',
    icon: History,
    closable: false,
    component: TmGuideMainPanel
  },
  {
    id: 'tm-draggable-doc',
    title: 'Draggable_History_Doc.ts',
    icon: Layers,
    component: TmDraggableDocPanel
  },
  {
    id: 'tm-side-panel',
    title: 'History Sidebar',
    icon: Layers,
    component: TmSidePanel
  }
];
