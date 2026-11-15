import type { RedDokiaViewSchema } from 'reddokia';
import DropTargetPanel from './DropTargetPanel';
import EagerProbePanel from './EagerProbePanel';
import KeepAliveCanvasPanel from './KeepAliveCanvasPanel';
import LazyProbePanel from './LazyProbePanel';

/**
 * [EN] View registry mapping the Keep-Alive, Lazy (`eagerMount: false`), Eager (`eagerMount: true`), and Drop Target views to React components.
 * [KO] Keep-Alive, Lazy(`eagerMount: false`), Eager(`eagerMount: true`), Drop Target 4개 뷰를 React 컴포넌트와 매핑하는 뷰 레지스트리입니다.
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
