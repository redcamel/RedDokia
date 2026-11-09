import { Layers, Monitor, Sparkles } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import {
  PopoutCompanionPanel,
  PopoutGuideMainPanel,
  PopoutSecondMonitorPanel
} from './panels';

export const step17ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'popout-guide-main',
    title: 'Multi-Monitor Popout Lab',
    icon: Monitor,
    closable: false,
    component: PopoutGuideMainPanel
  },
  {
    id: 'popout-second-monitor-view',
    title: 'Second Monitor Telemetry',
    icon: Sparkles,
    badge: 'POPOUT',
    component: PopoutSecondMonitorPanel
  },
  {
    id: 'popout-companion-view',
    title: 'Companion Monitor Tab #2',
    icon: Layers,
    component: PopoutCompanionPanel
  }
];
