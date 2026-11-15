import type { RedDokiaViewSchema } from 'reddokia';
import ZuDropTargetPanel from './ZuDropTargetPanel';
import ZuEagerProbePanel from './ZuEagerProbePanel';
import ZuKeepAliveCanvasPanel from './ZuKeepAliveCanvasPanel';
import ZuLazyProbePanel from './ZuLazyProbePanel';

/**
 * [EN] View registry mapping the Keep-Alive, Lazy (`eagerMount: false`), Eager (`eagerMount: true`), and Drop Target views to React components.
 * [KO] Keep-Alive, Lazy(`eagerMount: false`), Eager(`eagerMount: true`), Drop Target 4개 뷰를 React 컴포넌트와 매핑하는 뷰 레지스트리입니다.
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
