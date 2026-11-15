import type { RedDokiaViewSchema } from 'reddokia';
import DropTargetPanel from './DropTargetPanel.svelte';
import EagerProbePanel from './EagerProbePanel.svelte';
import KeepAliveCanvasPanel from './KeepAliveCanvasPanel.svelte';
import LazyProbePanel from './LazyProbePanel.svelte';

/**
 * [EN] View registry mapping the Keep-Alive, Lazy, Eager, and Drop Target views to Svelte 5 components (`.svelte`).
 * [KO] Keep-Alive, Lazy, Eager, Drop Target 4개 뷰를 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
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
