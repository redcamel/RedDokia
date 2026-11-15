import type { RedDokiaViewSchema } from 'reddokia';
import DropTargetPanel from './DropTargetPanel.vue';
import EagerProbePanel from './EagerProbePanel.vue';
import KeepAliveCanvasPanel from './KeepAliveCanvasPanel.vue';
import LazyProbePanel from './LazyProbePanel.vue';

/**
 * [EN] View registry mapping the Keep-Alive, Lazy, Eager, and Drop Target views to Vue 3 SFCs (`.vue`).
 * [KO] Keep-Alive, Lazy, Eager, Drop Target 4개 뷰를 Vue 3 단일 파일 컴포넌트(`.vue`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step22ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'keepalive-canvas',
    title: 'Keep-Alive State',
    badge: 'LIVE',
    component: KeepAliveCanvasPanel,
  },
  {
    id: 'lazy-probe',
    title: 'Lazy Probe',
    eagerMount: false,
    component: LazyProbePanel,
  },
  {
    id: 'eager-probe',
    title: 'Eager Probe',
    badge: 'EAGER',
    eagerMount: true,
    component: EagerProbePanel,
  },
  {
    id: 'drop-target',
    title: 'Drop Target Zone',
    component: DropTargetPanel,
  },
];
