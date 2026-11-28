/**
 * [EN] View registry for the view resize & geometry tutorial in Vue 3.
 * [KO] Vue 3 뷰 리사이즈 및 지오메트리 튜토리얼용 뷰 레지스트리입니다.
 */
import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import GeometryMonitorPanel from './GeometryMonitorPanel.vue';
import LiveCanvasPanel from './LiveCanvasPanel.vue';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'live-canvas',
    title: 'Live Canvas',
    icon: RedDokiaIcons.Sparkles,
    component: LiveCanvasPanel,
  },
  {
    id: 'geometry-monitor',
    title: 'Geometry Monitor',
    icon: RedDokiaIcons.Sliders,
    component: GeometryMonitorPanel,
  },
];
