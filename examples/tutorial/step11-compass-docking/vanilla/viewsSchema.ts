import type { RedDokiaViewSchema } from 'reddokia';
import CompassDockingPanel from './CompassDockingPanel';

/**
 * [EN] View registry mapping the 5 compass-docking tabs to the shared Vanilla DOM mount handler.
 * [KO] 5개의 나침반 도킹 탭 뷰 ID를 공통 순수 JS/TS DOM 마운트 핸들러와 매핑하는 뷰 레지스트리입니다.
 */
export const step11ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'compass-tab-1',
    title: 'Scene Camera',
    icon: 'Compass',
    component: CompassDockingPanel,
    params: { badgeText: 'SOURCE 01', accent: 'var(--rd-accent)' },
  },
  {
    id: 'compass-tab-2',
    title: 'Light Rig',
    icon: 'Sparkles',
    component: CompassDockingPanel,
    params: { badgeText: 'SOURCE 02', accent: 'var(--rd-accent-teal)' },
  },
  {
    id: 'compass-tab-3',
    title: 'Material Graph',
    icon: 'Layers',
    component: CompassDockingPanel,
    params: { badgeText: 'SOURCE 03', accent: 'var(--rd-accent)' },
  },
  {
    id: 'compass-target-a',
    title: 'Target Viewport A',
    icon: 'Monitor',
    component: CompassDockingPanel,
    params: { badgeText: 'TARGET A', accent: 'var(--rd-accent-teal)' },
  },
  {
    id: 'compass-target-b',
    title: 'Target Inspector B',
    icon: 'Sliders',
    component: CompassDockingPanel,
    params: { badgeText: 'TARGET B', accent: 'var(--rd-accent)' },
  },
];
