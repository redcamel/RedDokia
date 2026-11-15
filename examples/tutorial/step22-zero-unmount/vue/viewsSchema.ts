import type { RedDokiaViewSchema } from 'reddokia';
import ZuDropTargetPanel from './ZuDropTargetPanel.vue';
import ZuEagerProbePanel from './ZuEagerProbePanel.vue';
import ZuKeepAliveCanvasPanel from './ZuKeepAliveCanvasPanel.vue';
import ZuLazyProbePanel from './ZuLazyProbePanel.vue';

/**
 * [EN] View registry mapping the Keep-Alive, Lazy, Eager, and Drop Target views to Vue 3 SFCs (`.vue`).
 * [KO] Keep-Alive, Lazy, Eager, Drop Target 4개 뷰를 Vue 3 단일 파일 컴포넌트(`.vue`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step22ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'zu-keepalive-canvas',
    title: 'Keep-Alive State',
    badge: 'LIVE',
    component: ZuKeepAliveCanvasPanel,
  },
  {
    id: 'zu-lazy-probe',
    title: 'Lazy Probe',
    eagerMount: false,
    component: ZuLazyProbePanel,
  },
  {
    id: 'zu-eager-probe',
    title: 'Eager Probe',
    badge: 'EAGER',
    eagerMount: true,
    component: ZuEagerProbePanel,
  },
  {
    id: 'zu-drop-target',
    title: 'Drop Target Zone',
    component: ZuDropTargetPanel,
  },
];
