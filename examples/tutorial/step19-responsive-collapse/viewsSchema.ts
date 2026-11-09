import { Smartphone } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import {
  RespGuideCenterPanel,
  RespViewBottomPanel,
  RespViewLeftPanel,
  RespViewRightPanel
} from './panels';

export const step19ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'resp-guide-center',
    title: 'Responsive Auto-Collapse Lab',
    icon: Smartphone,
    closable: false,
    component: RespGuideCenterPanel
  },
  {
    id: 'resp-view-left',
    title: 'Left (< 680px Auto-Hide)',
    icon: Smartphone,
    component: RespViewLeftPanel
  },
  {
    id: 'resp-view-right',
    title: 'Right (< 920px Auto-Hide)',
    icon: Smartphone,
    component: RespViewRightPanel
  },
  {
    id: 'resp-view-bottom',
    title: 'Bottom (< 480px Auto-Hide)',
    icon: Smartphone,
    component: RespViewBottomPanel
  }
];
