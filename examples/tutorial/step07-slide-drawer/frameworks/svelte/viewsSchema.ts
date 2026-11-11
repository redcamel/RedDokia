import type { RedDokiaViewSchema } from 'reddokia';
import DrawerAssetsPanel from './DrawerAssetsPanel.svelte';
import DrawerCopilotPanel from './DrawerCopilotPanel.svelte';
import DrawerViewportPanel from './DrawerViewportPanel.svelte';

/**
 * [EN] View registry mapping 2 Slide-Over Drawer tool panels and 1 CenterStage viewport to Svelte 5 components (`.svelte`).
 * [KO] 2개의 슬라이드 오버 드로어 패널과 1개의 중앙 뷰포트 패널을 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
 */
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
