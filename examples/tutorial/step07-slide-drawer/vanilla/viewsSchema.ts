import type { RedDokiaViewSchema } from 'reddokia';
import DrawerAssetsPanel from './DrawerAssetsPanel';
import DrawerCopilotPanel from './DrawerCopilotPanel';
import DrawerViewportPanel from './DrawerViewportPanel';

/**
 * [EN] View registry mapping 2 Slide-Over Drawer tool panels and 1 CenterStage viewport to Vanilla DOM mount handlers.
 * [KO] 2개의 슬라이드 오버 드로어 패널과 1개의 중앙 뷰포트 패널을 순수 JS/TS DOM 마운트 핸들러와 매핑하는 뷰 레지스트리입니다.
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
