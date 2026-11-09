import { Compass, Layers, Move, Sparkles } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import {
  CompassMainGuidePanel,
  CompassTab2Panel,
  CompassTab3Panel,
  CompassTargetAPanel,
  CompassTargetBPanel
} from './panels';

export const step07ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'compass-main-guide',
    title: '5-Zone Compass & Pin Lab',
    icon: Compass,
    closable: false,
    component: CompassMainGuidePanel
  },
  {
    id: 'compass-tab-2',
    title: 'Draggable Tab #2',
    icon: Move,
    badge: 'DRAG ME',
    component: CompassTab2Panel
  },
  {
    id: 'compass-tab-3',
    title: 'Draggable Tab #3',
    icon: Sparkles,
    component: CompassTab3Panel
  },
  {
    id: 'compass-target-a',
    title: 'Target Group A',
    icon: Layers,
    component: CompassTargetAPanel
  },
  {
    id: 'compass-target-b',
    title: 'Target Group B',
    icon: Layers,
    component: CompassTargetBPanel
  }
];
