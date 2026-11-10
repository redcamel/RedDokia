import type { RedDokiaViewSchema } from 'reddokia/react';
import {
  ZuDropTargetPanel,
  ZuEagerProbePanel,
  ZuKeepAliveCanvasPanel,
  ZuLazyProbePanel
} from './panels';

export const step22ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'zu-keepalive-canvas',
    title: 'Keep-Alive State',
    badge: 'LIVE',
    component: ZuKeepAliveCanvasPanel
  },
  {
    id: 'zu-lazy-probe',
    title: 'Lazy Probe',
    eagerMount: false,
    component: ZuLazyProbePanel
  },
  {
    id: 'zu-eager-probe',
    title: 'Eager Probe',
    badge: 'EAGER',
    eagerMount: true,
    component: ZuEagerProbePanel
  },
  {
    id: 'zu-drop-target',
    title: 'Drop Target Zone',
    component: ZuDropTargetPanel
  }
];
