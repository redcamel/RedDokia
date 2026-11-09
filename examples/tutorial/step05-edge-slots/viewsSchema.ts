import {
  FolderTree,
  Layers,
  ListChecks,
  PanelBottom,
  Sliders,
  Sparkles
} from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import {
  EdgeGuideCenterPanel,
  SlotBottomPanel,
  SlotLeftBottomPanel,
  SlotLeftTopPanel,
  SlotRightBottomPanel,
  SlotRightTopPanel
} from './panels';

export const step05ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'edge-guide-center',
    title: '5-Corner EdgeSlot Hub',
    icon: Sparkles,
    closable: false,
    component: EdgeGuideCenterPanel
  },
  {
    id: 'slot-left-top',
    title: 'Project (left-top)',
    icon: FolderTree,
    component: SlotLeftTopPanel
  },
  {
    id: 'slot-left-bottom',
    title: 'Structure (left-bottom)',
    icon: Layers,
    component: SlotLeftBottomPanel
  },
  {
    id: 'slot-right-top',
    title: 'Inspector (right-top)',
    icon: Sliders,
    component: SlotRightTopPanel
  },
  {
    id: 'slot-right-bottom',
    title: 'Tasks (right-bottom)',
    icon: ListChecks,
    component: SlotRightBottomPanel
  },
  {
    id: 'slot-bottom',
    title: 'Console (bottom)',
    icon: PanelBottom,
    component: SlotBottomPanel
  }
];
