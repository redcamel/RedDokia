import type { RedDokiaViewSchema } from 'reddokia/react';
import { ConstFixedNavPanel, ConstFlexStagePanel, ConstSnapInspectorPanel } from './panels';

export const step04ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'const-fixed-nav',
    title: 'Fixed Nav',
    icon: 'Lock',
    defaultRole: 'tool',
    component: ConstFixedNavPanel,
  },
  {
    id: 'const-flex-stage',
    title: 'Elastic Stage',
    icon: 'Maximize2',
    defaultRole: 'document',
    component: ConstFlexStagePanel,
  },
  {
    id: 'const-snap-inspector',
    title: 'Snap Inspector',
    icon: 'Sliders',
    defaultRole: 'tool',
    component: ConstSnapInspectorPanel,
  },
];
