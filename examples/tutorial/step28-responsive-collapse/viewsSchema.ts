import type { RedDokiaViewSchema } from 'reddokia/react';
import { RespBottomPanel, RespCenterPanel, RespLeftPanel, RespRightPanel } from './panels';

export const step28ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'resp-left-view',
    title: 'Left (<680px)',
    icon: 'panel-left',
    component: RespLeftPanel
  },
  {
    id: 'resp-center-view',
    title: 'CenterStage',
    closable: false,
    component: RespCenterPanel
  },
  {
    id: 'resp-bottom-view',
    title: 'Bottom (<480px H)',
    icon: 'terminal',
    component: RespBottomPanel
  },
  {
    id: 'resp-right-view',
    title: 'Right (<920px)',
    icon: 'panel-right',
    component: RespRightPanel
  }
];
