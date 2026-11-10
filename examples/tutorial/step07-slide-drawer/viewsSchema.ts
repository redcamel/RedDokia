import type { RedDokiaViewSchema } from 'reddokia/react';
import { DrawerAssetsPanel, DrawerCopilotPanel, DrawerViewportPanel } from './panels';

export const step07ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'drawer-assets',
    title: 'Asset Browser',
    icon: 'Package',
    defaultRole: 'tool',
    component: DrawerAssetsPanel,
  },
  {
    id: 'drawer-viewport',
    title: 'RenderViewport.tsx',
    icon: 'Monitor',
    defaultRole: 'document',
    component: DrawerViewportPanel,
  },
  {
    id: 'drawer-copilot',
    title: 'AI Copilot',
    icon: 'Bot',
    defaultRole: 'tool',
    component: DrawerCopilotPanel,
  },
];
