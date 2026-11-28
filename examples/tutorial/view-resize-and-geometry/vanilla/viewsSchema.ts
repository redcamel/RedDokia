/**
 * [EN] View registry for the view resize & geometry tutorial in Vanilla JS.
 * [KO] Vanilla JS 뷰 리사이즈 및 지오메트리 튜토리얼용 뷰 레지스트리입니다.
 */
import { type RedDokiaViewSchema } from 'reddokia';
import slidersIcon from '../../../common/icons/sliders.svg?raw';
import sparklesIcon from '../../../common/icons/sparkles.svg?raw';
import GeometryMonitorPanel from './GeometryMonitorPanel';
import ResponsiveViewPanel from './ResponsiveViewPanel';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'responsive-viewport',
    title: 'Responsive Viewport',
    icon: sparklesIcon,
    component: ResponsiveViewPanel,
  },
  {
    id: 'geometry-monitor',
    title: 'Geometry Monitor',
    icon: slidersIcon,
    component: GeometryMonitorPanel,
  },
];
