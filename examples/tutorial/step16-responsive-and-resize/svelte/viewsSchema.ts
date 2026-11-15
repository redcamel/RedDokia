import type { RedDokiaViewSchema } from 'reddokia';
import ResizeStreamPanel from './ResizeStreamPanel.svelte';
import ResponsiveSidebarPanel from './ResponsiveSidebarPanel.svelte';

/**
 * [EN] View registry mapping the Responsive Sidebars and Live Resize Viewport in Svelte 5.
 * [KO] Svelte 5 환경에서 반응형 좌·우 사이드바와 실시간 리사이즈 뷰포트 패널을 매핑하는 뷰 레지스트리입니다.
 */
export const step16ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'left-sidebar',
    title: 'Left Sidebar (<680px)',
    icon: 'PanelLeft',
    component: ResponsiveSidebarPanel,
  },
  {
    id: 'resize-viewport',
    title: 'Live Resize Viewport',
    icon: 'Maximize2',
    closable: false,
    component: ResizeStreamPanel,
  },
  {
    id: 'right-inspector',
    title: 'Right Inspector (<920px)',
    icon: 'PanelRight',
    component: ResponsiveSidebarPanel,
  },
];
